import trendyolService from '../services/trendyolService.js';
import printService from '../services/printService.js';
import db from '../db/database.js';

class OrdersController {
  /**
   * Get pending orders from Trendyol API
   */
  async getPendingOrders(req, res) {
    try {
      const { page = 0, size = 50 } = req.query;

      // Fetch from Trendyol API
      const orders = await trendyolService.getPendingOrders(parseInt(page), parseInt(size));

      // Save to database
      for (const order of orders) {
        db.saveOrder(order);
        db.log(order.id, 'FETCH', `Order fetched from Trendyol API`, 'info');
      }

      res.json({
        success: true,
        data: orders,
        count: orders.length
      });
    } catch (error) {
      console.error('❌ Get Pending Orders Error:', error.message);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch pending orders',
        message: error.message
      });
    }
  }

  /**
   * Get orders from local database
   */
  async getLocalOrders(req, res) {
    try {
      const { status = 'Beklemede' } = req.query;
      const orders = db.getOrdersByStatus(status);

      res.json({
        success: true,
        data: orders,
        count: orders.length
      });
    } catch (error) {
      console.error('❌ Get Local Orders Error:', error.message);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch local orders',
        message: error.message
      });
    }
  }

  /**
   * Get single order details
   */
  async getOrderById(req, res) {
    try {
      const { id } = req.params;

      // Try to get from database first
      let order = db.getOrder(id);

      // If not in database, fetch from Trendyol
      if (!order) {
        order = await trendyolService.getOrderById(id);
        if (order) {
          db.saveOrder(order);
        }
      }

      if (!order) {
        return res.status(404).json({
          success: false,
          error: 'Order not found'
        });
      }

      res.json({
        success: true,
        data: order
      });
    } catch (error) {
      console.error('❌ Get Order Error:', error.message);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch order',
        message: error.message
      });
    }
  }

  /**
   * Approve order and print label
   */
  async approveOrder(req, res) {
    try {
      const { id } = req.params;

      // Get order from database
      const order = db.getOrder(id);
      if (!order) {
        return res.status(404).json({
          success: false,
          error: 'Order not found'
        });
      }

      // Approve order on Trendyol
      const approvalResult = await trendyolService.approveOrder(
        order.id,
        order.items
      );

      // Update order status
      db.updateOrderStatus(id, 'Onaylandı');
      db.log(id, 'APPROVE', 'Order approved on Trendyol', 'success');

      // Print label
      let printResult = null;
      try {
        printResult = await printService.printLabel(order);
        db.savePrintJob(id, printResult.printJobId || 'manual');
        db.log(id, 'PRINT', 'Label printed successfully', 'success');
      } catch (printError) {
        console.error('⚠️  Print failed but order is approved:', printError.message);
        db.log(id, 'PRINT', `Print failed: ${printError.message}`, 'warning', printError);
      }

      // Emit WebSocket event for frontend
      if (req.io) {
        req.io.emit('order:approved', {
          orderId: id,
          customerName: order.customerName,
          status: 'Onaylandı'
        });
      }

      res.json({
        success: true,
        message: 'Order approved successfully',
        data: {
          orderId: id,
          approval: approvalResult,
          print: printResult
        }
      });
    } catch (error) {
      console.error('❌ Approve Order Error:', error.message);
      db.log(req.params.id, 'APPROVE', `Approval failed: ${error.message}`, 'error', error);

      res.status(500).json({
        success: false,
        error: 'Failed to approve order',
        message: error.message
      });
    }
  }

  /**
   * Get next pending order (for Enter key workflow)
   */
  async getNextOrder(req, res) {
    try {
      const { currentId } = req.query;

      // Get all pending orders
      const orders = db.getOrdersByStatus('Beklemede');

      if (orders.length === 0) {
        return res.json({
          success: true,
          data: null,
          message: 'No more pending orders'
        });
      }

      // Find next order after current
      let nextOrder = orders[0];
      if (currentId) {
        const currentIndex = orders.findIndex(o => o.id === currentId);
        if (currentIndex !== -1 && currentIndex < orders.length - 1) {
          nextOrder = orders[currentIndex + 1];
        }
      }

      res.json({
        success: true,
        data: nextOrder
      });
    } catch (error) {
      console.error('❌ Get Next Order Error:', error.message);
      res.status(500).json({
        success: false,
        error: 'Failed to get next order',
        message: error.message
      });
    }
  }

  /**
   * Get order statistics
   */
  async getStats(req, res) {
    try {
      const stats = db.getStats();

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('❌ Get Stats Error:', error.message);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch statistics',
        message: error.message
      });
    }
  }

  /**
   * Get order logs
   */
  async getOrderLogs(req, res) {
    try {
      const { id } = req.params;
      const logs = db.getLogs(id);

      res.json({
        success: true,
        data: logs
      });
    } catch (error) {
      console.error('❌ Get Logs Error:', error.message);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch logs',
        message: error.message
      });
    }
  }

  /**
   * Sync orders from Trendyol (manual trigger)
   */
  async syncOrders(req, res) {
    try {
      const orders = await trendyolService.getPendingOrders();

      let syncedCount = 0;
      for (const order of orders) {
        db.saveOrder(order);
        syncedCount++;
      }

      // Emit WebSocket event
      if (req.io && syncedCount > 0) {
        req.io.emit('orders:synced', {
          count: syncedCount,
          timestamp: new Date().toISOString()
        });
      }

      res.json({
        success: true,
        message: `Synced ${syncedCount} orders`,
        count: syncedCount
      });
    } catch (error) {
      console.error('❌ Sync Orders Error:', error.message);
      res.status(500).json({
        success: false,
        error: 'Failed to sync orders',
        message: error.message
      });
    }
  }

  /**
   * Health check for all services
   */
  async healthCheck(req, res) {
    try {
      const trendyolHealth = await trendyolService.healthCheck();
      const printNodeHealth = await printService.healthCheck();

      res.json({
        success: true,
        services: {
          trendyol: trendyolHealth,
          printNode: printNodeHealth,
          database: { status: 'ok', message: 'Database connected' }
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Health check failed',
        message: error.message
      });
    }
  }
}

export default new OrdersController();

import express from 'express';
import trendyolService from '../services/trendyolService.js';
import db from '../db/database.js';

const router = express.Router();

/**
 * @route   POST /webhook/trendyol
 * @desc    Receive webhooks from Trendyol for new orders
 * @access  Public (should validate signature in production)
 */
router.post('/trendyol', async (req, res) => {
  try {
    console.log('📥 Webhook received from Trendyol');
    console.log('Headers:', req.headers);
    console.log('Body:', JSON.stringify(req.body, null, 2));

    const webhookData = req.body;

    // Validate webhook (add signature validation in production)
    if (!webhookData || !webhookData.orderNumber) {
      return res.status(400).json({
        success: false,
        error: 'Invalid webhook payload'
      });
    }

    // Fetch full order details from Trendyol API
    const order = await trendyolService.getOrderById(webhookData.orderNumber);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    // Save to database
    db.saveOrder(order);
    db.log(order.id, 'WEBHOOK', 'New order received via webhook', 'info');

    // Emit WebSocket event to frontend
    if (req.io) {
      req.io.emit('order:new', {
        order: order,
        message: `Yeni sipariş: ${order.customerName}`,
        timestamp: new Date().toISOString()
      });
      console.log('🔔 WebSocket event emitted: order:new');
    }

    // Respond to Trendyol (must be 200 OK)
    res.status(200).json({
      success: true,
      message: 'Webhook processed successfully',
      orderId: order.id
    });

  } catch (error) {
    console.error('❌ Webhook Error:', error.message);
    
    // Log error but still return 200 to prevent Trendyol retries
    db.log(null, 'WEBHOOK', `Webhook processing failed: ${error.message}`, 'error', error);
    
    res.status(200).json({
      success: false,
      error: 'Webhook processing failed',
      message: error.message
    });
  }
});

/**
 * @route   POST /webhook/trendyol/test
 * @desc    Test webhook endpoint with sample data
 * @access  Public
 */
router.post('/trendyol/test', async (req, res) => {
  try {
    console.log('🧪 Test webhook triggered');

    // Simulate webhook data
    const testWebhookData = {
      orderNumber: 'TEST-' + Date.now(),
      eventType: 'OrderCreated',
      timestamp: new Date().toISOString()
    };

    // Create test order with realistic product images
    const testOrder = {
      id: testWebhookData.orderNumber,
      orderDate: new Date().toISOString(),
      customerName: 'Test Müşteri',
      cargoType: 'Test Kargo',
      status: 'Beklemede',
      items: [
        {
          productName: 'Siyah Basic T-Shirt',
          variant: 'Siyah / L',
          quantity: 2,
          sku: 'TEST-SKU-001',
          productImage: 'https://cdn.dsmcdn.com/ty4/product/media/images/20210308/14/71533110/143594576/1/1_org_zoom.jpg'
        },
        {
          productName: 'Mavi Slim Fit Kot Pantolon',
          variant: 'Mavi / 32',
          quantity: 1,
          sku: 'TEST-SKU-002',
          productImage: 'https://cdn.dsmcdn.com/ty3/product/media/images/20210125/12/56633926/116723476/1/1_org_zoom.jpg'
        }
      ],
      shipmentAddress: {
        fullAddress: 'Atatürk Cad. No:123, Kadıköy/İstanbul'
      }
    };

    // Save to database
    db.saveOrder(testOrder);
    db.log(testOrder.id, 'WEBHOOK_TEST', 'Test webhook processed', 'info');

    // Emit WebSocket event
    if (req.io) {
      req.io.emit('order:new', {
        order: testOrder,
        message: 'Test webhook: Yeni sipariş',
        timestamp: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      message: 'Test webhook processed successfully',
      data: testOrder
    });

  } catch (error) {
    console.error('❌ Test Webhook Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Test webhook failed',
      message: error.message
    });
  }
});

/**
 * @route   GET /webhook/logs
 * @desc    Get webhook logs (for debugging)
 * @access  Public (should be protected in production)
 */
router.get('/logs', (req, res) => {
  try {
    const logs = db.db.prepare(`
      SELECT * FROM logs 
      WHERE action LIKE '%WEBHOOK%' 
      ORDER BY created_at DESC 
      LIMIT 50
    `).all();

    res.json({
      success: true,
      data: logs
    });
  } catch (error) {
    console.error('❌ Get Webhook Logs Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch webhook logs',
      message: error.message
    });
  }
});

export default router;

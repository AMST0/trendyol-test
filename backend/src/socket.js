import { Server } from 'socket.io';
import trendyolService from './services/trendyolService.js';
import db from './db/database.js';

let io = null;

/**
 * Initialize Socket.io server
 * @param {Object} httpServer - HTTP server instance
 * @returns {Object} - Socket.io server instance
 */
export function initializeSocket(httpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true
    },
    transports: ['websocket', 'polling']
  });

  io.on('connection', (socket) => {
    console.log('🔌 Client connected:', socket.id);

    // Send initial connection message
    socket.emit('connected', {
      message: 'Connected to Trendyol Order Manager',
      timestamp: new Date().toISOString()
    });

    // Handle client requesting pending orders
    socket.on('orders:request', async () => {
      try {
        const orders = db.getOrdersByStatus('Beklemede');
        socket.emit('orders:data', {
          orders: orders,
          count: orders.length
        });
      } catch (error) {
        socket.emit('error', {
          message: 'Failed to fetch orders',
          error: error.message
        });
      }
    });

    // Handle client subscribing to order updates
    socket.on('orders:subscribe', () => {
      socket.join('orders-room');
      console.log(`📢 Client ${socket.id} subscribed to order updates`);
    });

    // Handle client unsubscribing
    socket.on('orders:unsubscribe', () => {
      socket.leave('orders-room');
      console.log(`📢 Client ${socket.id} unsubscribed from order updates`);
    });

    // Handle ping/pong for connection health
    socket.on('ping', () => {
      socket.emit('pong', { timestamp: Date.now() });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('🔌 Client disconnected:', socket.id);
    });
  });

  // Start auto-polling for new orders (every 30 seconds)
  // DISABLED: Uncomment to enable
  // startOrderPolling();

  return io;
}

/**
 * Get Socket.io instance
 */
export function getIO() {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
}

/**
 * Emit new order event to all connected clients
 * @param {Object} order - New order data
 */
export function emitNewOrder(order) {
  if (io) {
    io.to('orders-room').emit('order:new', {
      order: order,
      message: `Yeni sipariş: ${order.customerName}`,
      timestamp: new Date().toISOString()
    });
    console.log(`🔔 New order event emitted: ${order.id}`);
  }
}

/**
 * Emit order approved event
 * @param {string} orderId
 * @param {Object} data
 */
export function emitOrderApproved(orderId, data) {
  if (io) {
    io.to('orders-room').emit('order:approved', {
      orderId: orderId,
      ...data,
      timestamp: new Date().toISOString()
    });
    console.log(`✅ Order approved event emitted: ${orderId}`);
  }
}

/**
 * Emit orders synced event
 * @param {number} count
 */
export function emitOrdersSynced(count) {
  if (io) {
    io.to('orders-room').emit('orders:synced', {
      count: count,
      timestamp: new Date().toISOString()
    });
    console.log(`🔄 Orders synced event emitted: ${count} orders`);
  }
}

/**
 * Auto-poll Trendyol API for new orders
 * Runs every 30 seconds as fallback if webhook is not active
 */
let pollingInterval = null;

function startOrderPolling() {
  const POLL_INTERVAL = 30000; // 30 seconds
  
  // Disable polling if no Trendyol credentials
  if (!process.env.SUPPLIER_ID || !process.env.USERNAME || !process.env.PASSWORD) {
    console.log('⚠️  Auto-polling disabled (No Trendyol credentials)');
    return;
  }

  if (pollingInterval) {
    clearInterval(pollingInterval);
  }

  console.log('🔄 Started auto-polling for new orders (every 30s)');

  pollingInterval = setInterval(async () => {
    try {
      // Get current pending orders from database
      const localOrders = db.getOrdersByStatus('Beklemede');
      const localOrderIds = new Set(localOrders.map(o => o.id));

      // Fetch fresh orders from Trendyol
      const freshOrders = await trendyolService.getPendingOrders(0, 20);

      // Check for new orders
      let newOrdersCount = 0;
      for (const order of freshOrders) {
        if (!localOrderIds.has(order.id)) {
          // New order found!
          db.saveOrder(order);
          db.log(order.id, 'POLL', 'New order detected via polling', 'info');
          emitNewOrder(order);
          newOrdersCount++;
        }
      }

      if (newOrdersCount > 0) {
        console.log(`✨ Polling found ${newOrdersCount} new orders`);
      }

    } catch (error) {
      console.error('❌ Polling error:', error.message);
    }
  }, POLL_INTERVAL);
}

/**
 * Stop order polling
 */
export function stopOrderPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
    console.log('🛑 Stopped auto-polling');
  }
}

/**
 * Broadcast message to all clients
 * @param {string} event
 * @param {Object} data
 */
export function broadcast(event, data) {
  if (io) {
    io.emit(event, data);
  }
}

export default {
  initializeSocket,
  getIO,
  emitNewOrder,
  emitOrderApproved,
  emitOrdersSynced,
  stopOrderPolling,
  broadcast
};

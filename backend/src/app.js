import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { initializeSocket } from './socket.js';
import ordersRoutes from './routes/orders.js';
import webhookRoutes from './routes/webhook.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Create HTTP server
const httpServer = createServer(app);

// Initialize Socket.io
const io = initializeSocket(httpServer);

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Attach Socket.io to requests
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Trendyol Order Management Backend',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/orders', ordersRoutes);
app.use('/webhook', webhookRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('❌ Server Error:', error);
  
  res.status(error.status || 500).json({
    success: false,
    error: error.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  });
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down gracefully...');
  httpServer.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

// Start server
httpServer.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🚀 Trendyol Order Management Backend                   ║
║                                                           ║
║   Server running on: http://localhost:${PORT}             ║
║   WebSocket enabled on: ws://localhost:${PORT}            ║
║   Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}
║                                                           ║
║   📡 Available Endpoints:                                 ║
║   GET  /                          - Health check         ║
║   GET  /api/orders/pending        - Get pending orders   ║
║   GET  /api/orders/local          - Get local orders     ║
║   GET  /api/orders/next           - Get next order       ║
║   POST /api/orders/:id/approve    - Approve order        ║
║   POST /api/orders/sync           - Sync orders          ║
║   GET  /api/orders/stats          - Get statistics       ║
║   GET  /api/orders/health/check   - Service health       ║
║   POST /webhook/trendyol          - Trendyol webhook     ║
║   POST /webhook/trendyol/test     - Test webhook         ║
║                                                           ║
║   🔌 WebSocket Events:                                    ║
║   - order:new                     - New order received   ║
║   - order:approved                - Order approved       ║
║   - orders:synced                 - Orders synced        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

export default app;

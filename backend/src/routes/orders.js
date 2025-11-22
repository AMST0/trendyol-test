import express from 'express';
import ordersController from '../controllers/ordersController.js';

const router = express.Router();

/**
 * @route   GET /api/orders/pending
 * @desc    Get pending orders from Trendyol API
 * @access  Public (should be protected in production)
 */
router.get('/pending', ordersController.getPendingOrders);

/**
 * @route   GET /api/orders/local
 * @desc    Get orders from local database
 * @query   status - Filter by status (default: 'Beklemede')
 * @access  Public
 */
router.get('/local', ordersController.getLocalOrders);

/**
 * @route   GET /api/orders/next
 * @desc    Get next pending order (for Enter key workflow)
 * @query   currentId - Current order ID
 * @access  Public
 */
router.get('/next', ordersController.getNextOrder);

/**
 * @route   GET /api/orders/stats
 * @desc    Get order statistics
 * @access  Public
 */
router.get('/stats', ordersController.getStats);

/**
 * @route   GET /api/orders/:id
 * @desc    Get single order by ID
 * @access  Public
 */
router.get('/:id', ordersController.getOrderById);

/**
 * @route   POST /api/orders/:id/approve
 * @desc    Approve order and print label
 * @access  Public (should be protected in production)
 */
router.post('/:id/approve', ordersController.approveOrder);

/**
 * @route   GET /api/orders/:id/logs
 * @desc    Get logs for an order
 * @access  Public
 */
router.get('/:id/logs', ordersController.getOrderLogs);

/**
 * @route   POST /api/orders/sync
 * @desc    Manually sync orders from Trendyol
 * @access  Public (should be protected in production)
 */
router.post('/sync', ordersController.syncOrders);

/**
 * @route   GET /api/orders/health
 * @desc    Health check for all services
 * @access  Public
 */
router.get('/health/check', ordersController.healthCheck);

export default router;

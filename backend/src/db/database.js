import { writeFileSync, readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class DatabaseService {
  constructor() {
    this.dbPath = join(__dirname, 'data.json');
    this.data = {
      orders: [],
      logs: [],
      printJobs: []
    };
    this.init();
  }

  init() {
    try {
      if (existsSync(this.dbPath)) {
        const fileContent = readFileSync(this.dbPath, 'utf-8');
        this.data = JSON.parse(fileContent);
        console.log('✅ Database loaded:', this.data.orders.length, 'orders');
      } else {
        this.createMockData();
        this.save();
        console.log('✅ Database created with mock data');
      }
    } catch (error) {
      console.error('❌ Database init error:', error.message);
      this.createMockData();
      this.save();
    }
  }

  createMockData() {
    this.data.orders = [
      {
        id: 'TY-' + Date.now(),
        orderDate: new Date().toISOString(),
        customerName: 'Ahmet Yılmaz',
        cargoType: 'Yurtiçi Kargo',
        status: 'Beklemede',
        items: [
          {
            productName: 'Beyaz Basic T-Shirt',
            variant: 'Beyaz / M',
            quantity: 2,
            sku: 'TSH-001-WHT-M',
            productImage: 'https://cdn.dsmcdn.com/ty4/product/media/images/20210308/14/71533110/143594576/1/1_org_zoom.jpg'
          },
          {
            productName: 'Siyah Spor Ayakkabı',
            variant: 'Siyah / 42',
            quantity: 1,
            sku: 'SHO-002-BLK-42',
            productImage: 'https://cdn.dsmcdn.com/ty3/product/media/images/20210125/12/56633926/116723476/1/1_org_zoom.jpg'
          }
        ],
        shipmentAddress: {
          fullAddress: 'Atatürk Cad. No:123, Kadıköy/İstanbul'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }

  save() {
    try {
      writeFileSync(this.dbPath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (error) {
      console.error('❌ Failed to save database:', error.message);
    }
  }

  saveOrder(orderData) {
    const index = this.data.orders.findIndex(o => o.id === orderData.id);
    
    if (index !== -1) {
      this.data.orders[index] = {
        ...orderData,
        updatedAt: new Date().toISOString()
      };
    } else {
      this.data.orders.push({
        ...orderData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    this.save();
    return orderData.id;
  }

  getOrder(orderId) {
    return this.data.orders.find(o => o.id === orderId) || null;
  }

  getOrdersByStatus(status = 'Beklemede') {
    return this.data.orders
      .filter(o => o.status === status)
      .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
  }

  updateOrderStatus(orderId, newStatus) {
    const order = this.data.orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      order.updatedAt = new Date().toISOString();
      this.save();
    }
  }

  log(orderId, action, message, status = 'info', errorDetails = null) {
    this.data.logs.push({
      id: Date.now(),
      orderId,
      action,
      message,
      status,
      errorDetails: errorDetails ? JSON.stringify(errorDetails) : null,
      createdAt: new Date().toISOString()
    });

    if (this.data.logs.length > 1000) {
      this.data.logs = this.data.logs.slice(-1000);
    }

    this.save();
  }

  getLogs(orderId) {
    return this.data.logs
      .filter(l => l.orderId === orderId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  savePrintJob(orderId, printJobId) {
    this.data.printJobs.push({
      id: Date.now(),
      orderId,
      printJobId,
      status: 'completed',
      printedAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    });
    this.save();
  }

  getStats() {
    const totalOrders = this.data.orders.length;
    const pendingOrders = this.data.orders.filter(o => o.status === 'Beklemede').length;
    
    const today = new Date().toISOString().split('T')[0];
    const completedToday = this.data.orders.filter(o => 
      (o.status === 'Kargoya Verildi' || o.status === 'Onaylandı') && 
      o.updatedAt && 
      o.updatedAt.startsWith(today)
    ).length;

    return {
      totalOrders,
      pendingOrders,
      completedToday
    };
  }

  cleanupLogs(daysToKeep = 30) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    const before = this.data.logs.length;
    this.data.logs = this.data.logs.filter(log => 
      new Date(log.createdAt) > cutoffDate
    );
    const after = this.data.logs.length;

    this.save();
    console.log(`🧹 Cleaned up ${before - after} old log entries`);
    return before - after;
  }

  close() {
    this.save();
  }
}

export default new DatabaseService();

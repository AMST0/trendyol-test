import axios from 'axios';

class TrendyolService {
  constructor() {
    this.baseURL = process.env.TRENDYOL_API_URL || 'https://api.trendyol.com/sapigw/suppliers';
    this.supplierId = process.env.SUPPLIER_ID;
    this.username = process.env.USERNAME;
    this.password = process.env.PASSWORD;
    
    // Create axios instance with Basic Auth
    this.client = axios.create({
      baseURL: this.baseURL,
      auth: {
        username: this.username,
        password: this.password
      },
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Trendyol-Order-Manager/1.0'
      }
    });
  }

  /**
   * Get pending orders (awaiting shipment)
   * @param {number} page - Page number (default: 0)
   * @param {number} size - Page size (default: 50)
   * @returns {Promise<Array>} - List of pending orders
   */
  async getPendingOrders(page = 0, size = 50) {
    try {
      // Correct endpoint: GET /suppliers/{supplierId}/orders
      const response = await this.client.get(`/${this.supplierId}/orders`, {
        params: {
          status: 'Created', // Try 'Created' status for new orders
          page,
          size,
          orderByField: 'PackageLastModifiedDate',
          orderByDirection: 'DESC'
        }
      });

      return this.normalizeOrders(response.data.content || []);
    } catch (error) {
      console.error('❌ Trendyol API Error (Get Pending Orders):', error.message);
      if (error.response) {
        console.error('Response Status:', error.response.status);
        console.error('Response Data:', error.response.data);
        console.error('Request URL:', error.config?.url);
      }
      // Return empty array instead of throwing
      return [];
    }
  }

  /**
   * Get order details by ID
   * @param {string} orderNumber - Trendyol order number
   * @returns {Promise<Object>} - Order details
   */
  async getOrderById(orderNumber) {
    try {
      const response = await this.client.get(`/${this.supplierId}/orders/${orderNumber}`);
      return this.normalizeOrder(response.data);
    } catch (error) {
      console.error(`❌ Trendyol API Error (Get Order ${orderNumber}):`, error.message);
      throw error;
    }
  }

  /**
   * Approve order and create shipment package
   * @param {string} orderNumber - Trendyol order number
   * @param {Array} lines - Order lines to approve
   * @returns {Promise<Object>} - Approval result
   */
  async approveOrder(orderNumber, lines) {
    try {
      const payload = {
        shipmentPackageList: [
          {
            orderNumber: orderNumber,
            lines: lines.map(line => ({
              lineId: line.lineId,
              quantity: line.quantity
            }))
          }
        ]
      };

      const response = await this.client.post(
        `/${this.supplierId}/orders/shipment-packages`,
        payload
      );

      console.log(`✅ Order ${orderNumber} approved successfully`);
      return response.data;
    } catch (error) {
      console.error(`❌ Trendyol API Error (Approve Order ${orderNumber}):`, error.message);
      if (error.response) {
        console.error('Response:', error.response.data);
      }
      throw error;
    }
  }

  /**
   * Get shipping label (PDF) for an order
   * @param {string} packageId - Shipment package ID
   * @returns {Promise<Buffer>} - PDF buffer
   */
  async getShippingLabel(packageId) {
    try {
      const response = await this.client.get(
        `/${this.supplierId}/orders/shipment-packages/${packageId}/label`,
        { responseType: 'arraybuffer' }
      );

      console.log(`✅ Shipping label retrieved for package ${packageId}`);
      return Buffer.from(response.data);
    } catch (error) {
      console.error(`❌ Trendyol API Error (Get Label ${packageId}):`, error.message);
      throw error;
    }
  }

  /**
   * Update tracking number for shipment
   * @param {string} packageId - Shipment package ID
   * @param {string} trackingNumber - Cargo tracking number
   * @returns {Promise<Object>} - Update result
   */
  async updateTrackingNumber(packageId, trackingNumber) {
    try {
      const response = await this.client.put(
        `/${this.supplierId}/orders/shipment-packages/${packageId}/tracking-number`,
        { trackingNumber }
      );

      console.log(`✅ Tracking number updated for package ${packageId}`);
      return response.data;
    } catch (error) {
      console.error(`❌ Trendyol API Error (Update Tracking ${packageId}):`, error.message);
      throw error;
    }
  }

  /**
   * Normalize order data to match frontend format
   * @param {Object} trendyolOrder - Raw Trendyol order object
   * @returns {Object} - Normalized order
   */
  normalizeOrder(trendyolOrder) {
    return {
      id: trendyolOrder.orderNumber,
      orderDate: trendyolOrder.orderDate,
      customerName: trendyolOrder.customerFirstName + ' ' + trendyolOrder.customerLastName,
      cargoType: trendyolOrder.cargoProviderName || 'Standart Kargo',
      status: this.mapStatus(trendyolOrder.status),
      items: trendyolOrder.lines?.map(line => ({
        lineId: line.id,
        productImage: line.productPicture || 'https://via.placeholder.com/800x800?text=No+Image',
        productName: line.productName,
        variant: `${line.productColor || ''} ${line.productSize || ''}`.trim() || 'Standart',
        quantity: line.quantity,
        sku: line.merchantSku || line.barcode,
        barcode: line.barcode
      })) || [],
      // Trendyol specific fields
      packageId: trendyolOrder.shipmentPackageId,
      cargoTrackingNumber: trendyolOrder.cargoTrackingNumber,
      invoiceNumber: trendyolOrder.invoiceNumber,
      tcIdentityNumber: trendyolOrder.tcIdentityNumber,
      shipmentAddress: {
        name: trendyolOrder.shipmentAddress?.firstName + ' ' + trendyolOrder.shipmentAddress?.lastName,
        address: trendyolOrder.shipmentAddress?.address1,
        district: trendyolOrder.shipmentAddress?.district,
        city: trendyolOrder.shipmentAddress?.city,
        fullAddress: `${trendyolOrder.shipmentAddress?.address1}, ${trendyolOrder.shipmentAddress?.district}/${trendyolOrder.shipmentAddress?.city}`
      }
    };
  }

  /**
   * Normalize multiple orders
   */
  normalizeOrders(orders) {
    return orders.map(order => this.normalizeOrder(order));
  }

  /**
   * Map Trendyol status to frontend status
   */
  mapStatus(trendyolStatus) {
    const statusMap = {
      'Awaiting': 'Beklemede',
      'Created': 'Oluşturuldu',
      'Shipped': 'Kargoya Verildi',
      'Delivered': 'Teslim Edildi',
      'Cancelled': 'İptal Edildi'
    };
    return statusMap[trendyolStatus] || trendyolStatus;
  }

  /**
   * Health check for Trendyol API connection
   */
  async healthCheck() {
    try {
      await this.client.get(`/${this.supplierId}/orders`, {
        params: { page: 0, size: 1 }
      });
      return { status: 'ok', message: 'Trendyol API connection successful' };
    } catch (error) {
      return { 
        status: 'error', 
        message: 'Trendyol API connection failed',
        error: error.message 
      };
    }
  }
}

export default new TrendyolService();

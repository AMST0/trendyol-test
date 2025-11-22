import axios from 'axios';
import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';

class PrintService {
  constructor() {
    this.printNodeApiKey = process.env.PRINTNODE_API_KEY;
    this.printerId = process.env.PRINTER_ID; // PrintNode printer ID
    this.printNodeBaseURL = 'https://api.printnode.com';
  }

  /**
   * Generate shipping label PDF with barcode
   * @param {Object} orderData - Order information
   * @returns {Promise<Buffer>} - PDF buffer
   */
  async generateLabelPDF(orderData) {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({
          size: [283.46, 425.20], // 100x150mm (4x6 inch) shipping label
          margin: 20
        });

        const chunks = [];
        doc.on('data', chunk => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // Title
        doc.fontSize(16)
           .font('Helvetica-Bold')
           .text('KARGO ETİKETİ', { align: 'center' });
        
        doc.moveDown(0.5);

        // Order Info
        doc.fontSize(10)
           .font('Helvetica')
           .text(`Sipariş No: ${orderData.id}`, { align: 'left' });
        
        doc.text(`Tarih: ${new Date(orderData.orderDate).toLocaleDateString('tr-TR')}`);
        
        doc.moveDown(0.5);

        // Customer Info (Larger font)
        doc.fontSize(14)
           .font('Helvetica-Bold')
           .text('GÖNDERİ ADRESİ:', { underline: true });
        
        doc.moveDown(0.3);
        doc.fontSize(12)
           .font('Helvetica-Bold')
           .text(orderData.customerName);
        
        doc.fontSize(10)
           .font('Helvetica')
           .text(orderData.shipmentAddress?.fullAddress || 'Adres bilgisi yok', {
             width: 240,
             align: 'left'
           });

        doc.moveDown(1);

        // Product List
        doc.fontSize(10)
           .font('Helvetica-Bold')
           .text('ÜRÜNLER:');
        
        doc.font('Helvetica');
        orderData.items.forEach((item, index) => {
          doc.fontSize(9)
             .text(`${index + 1}. ${item.productName} (${item.variant}) x${item.quantity}`);
          doc.fontSize(8)
             .text(`   SKU: ${item.sku}`);
        });

        doc.moveDown(1);

        // Barcode/QR Code
        const barcodeData = `TY-${orderData.id}`;
        
        QRCode.toDataURL(barcodeData, { width: 150 })
          .then(qrDataURL => {
            const qrBuffer = Buffer.from(qrDataURL.split(',')[1], 'base64');
            doc.image(qrBuffer, {
              fit: [120, 120],
              align: 'center'
            });

            doc.moveDown(0.5);
            doc.fontSize(10)
               .text(barcodeData, { align: 'center' });

            doc.moveDown(1);

            // Cargo Provider
            doc.fontSize(9)
               .font('Helvetica-Bold')
               .text(`Kargo: ${orderData.cargoType}`, { align: 'center' });

            doc.end();
          })
          .catch(reject);

      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Generate ZPL code for thermal printers (Zebra, etc.)
   * @param {Object} orderData - Order information
   * @returns {String} - ZPL code
   */
  generateZPL(orderData) {
    const zpl = `
^XA
^FO50,50^A0N,40,40^FD KARGO ETIKETI ^FS
^FO50,100^GB700,3,3^FS
^FO50,120^A0N,25,25^FDSiparis No: ${orderData.id}^FS
^FO50,150^A0N,20,20^FDTarih: ${new Date(orderData.orderDate).toLocaleDateString('tr-TR')}^FS
^FO50,200^GB700,3,3^FS
^FO50,220^A0N,30,30^FD${orderData.customerName}^FS
^FO50,260^A0N,20,20^FD${orderData.shipmentAddress?.city || ''}^FS
^FO50,290^A0N,18,18^FD${orderData.shipmentAddress?.district || ''}^FS
^FO50,350^BQN,2,6^FDQA,TY-${orderData.id}^FS
^FO50,500^A0N,20,20^FDKargo: ${orderData.cargoType}^FS
^XZ
    `.trim();

    return zpl;
  }

  /**
   * Send print job to PrintNode
   * @param {Buffer} pdfBuffer - PDF buffer to print
   * @param {String} title - Print job title
   * @returns {Promise<Object>} - PrintNode response
   */
  async printViaPrintNode(pdfBuffer, title = 'Shipping Label') {
    try {
      if (!this.printNodeApiKey) {
        throw new Error('PrintNode API key not configured');
      }

      const base64PDF = pdfBuffer.toString('base64');

      const printJob = {
        printerId: parseInt(this.printerId),
        title: title,
        contentType: 'pdf_base64',
        content: base64PDF,
        source: 'Trendyol Order Manager'
      };

      const response = await axios.post(
        `${this.printNodeBaseURL}/printjobs`,
        printJob,
        {
          auth: {
            username: this.printNodeApiKey,
            password: ''
          },
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      console.log(`✅ Print job sent to PrintNode: ${response.data}`);
      return { success: true, jobId: response.data };
    } catch (error) {
      console.error('❌ PrintNode Error:', error.message);
      if (error.response) {
        console.error('Response:', error.response.data);
      }
      throw error;
    }
  }

  /**
   * Get available printers from PrintNode
   * @returns {Promise<Array>} - List of printers
   */
  async getAvailablePrinters() {
    try {
      if (!this.printNodeApiKey) {
        return [];
      }

      const response = await axios.get(
        `${this.printNodeBaseURL}/printers`,
        {
          auth: {
            username: this.printNodeApiKey,
            password: ''
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('❌ PrintNode Error (Get Printers):', error.message);
      return [];
    }
  }

  /**
   * Main function: Generate and print label
   * @param {Object} orderData - Order information
   * @returns {Promise<Object>} - Print result
   */
  async printLabel(orderData) {
    try {
      // Generate PDF
      const pdfBuffer = await this.generateLabelPDF(orderData);
      
      // If PrintNode is configured, send to printer
      if (this.printNodeApiKey && this.printerId) {
        const printResult = await this.printViaPrintNode(
          pdfBuffer,
          `Sipariş #${orderData.id}`
        );
        return {
          success: true,
          message: 'Label printed successfully',
          printJobId: printResult.jobId,
          pdf: pdfBuffer
        };
      } else {
        // If no printer configured, just return PDF
        console.log('⚠️  PrintNode not configured, returning PDF only');
        return {
          success: true,
          message: 'Label generated (printer not configured)',
          pdf: pdfBuffer
        };
      }
    } catch (error) {
      console.error('❌ Print Label Error:', error.message);
      throw error;
    }
  }

  /**
   * Health check for PrintNode connection
   */
  async healthCheck() {
    try {
      if (!this.printNodeApiKey) {
        return {
          status: 'warning',
          message: 'PrintNode API key not configured'
        };
      }

      const printers = await this.getAvailablePrinters();
      return {
        status: 'ok',
        message: 'PrintNode connected',
        printersCount: printers.length
      };
    } catch (error) {
      return {
        status: 'error',
        message: 'PrintNode connection failed',
        error: error.message
      };
    }
  }
}

export default new PrintService();

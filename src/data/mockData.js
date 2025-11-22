// Mock veri - backend hazır olana kadar kullanılacak
export const mockOrders = [
  {
    id: "TY123456789",
    orderDate: "2025-10-19T10:30:00",
    customerName: "Ahmet Yılmaz",
    cargoType: "Trendyol Express",
    status: "pending",
    items: [
      {
        productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
        productName: "Premium Kablosuz Kulaklık",
        variant: "Siyah - Tek Beden",
        quantity: 1,
        sku: "KL-2024-BLK"
      }
    ]
  },
  {
    id: "TY123456790",
    orderDate: "2025-10-19T10:45:00",
    customerName: "Ayşe Demir",
    cargoType: "Yurtiçi Kargo",
    status: "pending",
    items: [
      {
        productImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop",
        productName: "Erkek Denim Pantolon",
        variant: "Mavi - 32 Beden",
        quantity: 2,
        sku: "PNT-1045-BLU"
      },
      {
        productImage: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=800&fit=crop",
        productName: "Erkek Deri Kemer",
        variant: "Kahverengi - 110cm",
        quantity: 1,
        sku: "BLT-3021-BRW"
      }
    ]
  },
  {
    id: "TY123456791",
    orderDate: "2025-10-19T11:00:00",
    customerName: "Mehmet Kaya",
    cargoType: "Trendyol Express",
    status: "pending",
    items: [
      {
        productImage: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=800&fit=crop",
        productName: "Kadın Spor Ayakkabı",
        variant: "Beyaz - 38 Numara",
        quantity: 1,
        sku: "SHO-5034-WHT"
      }
    ]
  },
  {
    id: "TY123456792",
    orderDate: "2025-10-19T11:15:00",
    customerName: "Zeynep Arslan",
    cargoType: "PTT Kargo",
    status: "pending",
    items: [
      {
        productImage: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=800&h=800&fit=crop",
        productName: "Erkek Basic T-Shirt",
        variant: "Beyaz - L Beden",
        quantity: 3,
        sku: "TSH-7012-WHT"
      },
      {
        productImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop",
        productName: "Erkek Basic T-Shirt",
        variant: "Siyah - L Beden",
        quantity: 2,
        sku: "TSH-7012-BLK"
      },
      {
        productImage: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=800&fit=crop",
        productName: "Erkek Basic T-Shirt",
        variant: "Lacivert - L Beden",
        quantity: 1,
        sku: "TSH-7012-NVY"
      }
    ]
  },
  {
    id: "TY123456793",
    orderDate: "2025-10-19T11:30:00",
    customerName: "Can Özdemir",
    cargoType: "Trendyol Express",
    status: "processing",
    items: [
      {
        productImage: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&h=800&fit=crop",
        productName: "Bluetooth Hoparlör",
        variant: "Kırmızı - Tek Beden",
        quantity: 1,
        sku: "SPK-9023-RED"
      },
      {
        productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
        productName: "Kablosuz Kulaklık",
        variant: "Beyaz - Tek Beden",
        quantity: 1,
        sku: "HPH-8014-WHT"
      }
    ]
  },
  {
    id: "TY123456794",
    orderDate: "2025-10-19T09:00:00",
    customerName: "Elif Şahin",
    cargoType: "Yurtiçi Kargo",
    status: "completed",
    items: [
      {
        productImage: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=800&fit=crop",
        productName: "Kadın Deri Çanta",
        variant: "Kahverengi - Standart",
        quantity: 1,
        sku: "BAG-4056-BRW"
      }
    ]
  },
  {
    id: "TY123456795",
    orderDate: "2025-10-19T09:15:00",
    customerName: "Burak Yıldız",
    cargoType: "Trendyol Express",
    status: "completed",
    items: [
      {
        productImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
        productName: "Erkek Spor Ayakkabı",
        variant: "Siyah - 42 Numara",
        quantity: 1,
        sku: "SHO-6089-BLK"
      }
    ]
  }
];

export const mockStats = {
  todayOrders: 47,
  preparedOrders: 21,
  pendingOrders: 26,
  targetOrders: 100,
  completionRate: 45
};

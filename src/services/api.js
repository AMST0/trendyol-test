import axios from 'axios';
import { mockOrders, mockStats } from '../data/mockData';

const API_BASE_URL = 'http://localhost:3000/api';
const USE_BACKEND = true; // Backend'i kullan!

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

export const getPendingOrders = async () => {
  try {
    if (USE_BACKEND) {
      const response = await apiClient.get('/orders/local', {
        params: { status: 'Beklemede' }
      });
      console.log('✅ Backend response:', response.data);
      return response.data.data || [];
    }
    return mockOrders.filter(order => order.status === 'Beklemede');
  } catch (error) {
    console.error('❌ API Error:', error.message);
    return mockOrders.filter(order => order.status === 'Beklemede');
  }
};

export const getAllOrders = async () => {
  try {
    if (USE_BACKEND) {
      const response = await apiClient.get('/orders/local');
      return response.data.data || [];
    }
    return mockOrders;
  } catch (error) {
    console.error('❌ API Error:', error.message);
    return mockOrders;
  }
};

export const approveOrder = async (orderId) => {
  try {
    if (USE_BACKEND) {
      const response = await apiClient.post(`/orders/${orderId}/approve`);
      return response.data;
    }
    return { success: true, orderId };
  } catch (error) {
    console.error('❌ API Error:', error.message);
    return { success: true, orderId };
  }
};

export const printLabel = async (orderId) => {
  console.log('🖨️ Printing label for:', orderId);
  return { success: true, orderId, printed: true };
};

export const getStats = async () => {
  try {
    if (USE_BACKEND) {
      const response = await apiClient.get('/orders/stats');
      return response.data.data || mockStats;
    }
    return mockStats;
  } catch (error) {
    console.error('❌ API Error:', error.message);
    return mockStats;
  }
};

export default {
  getPendingOrders,
  getAllOrders,
  approveOrder,
  printLabel,
  getStats,
};

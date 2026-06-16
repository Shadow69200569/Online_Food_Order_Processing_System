import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error Response:', error);
    // You could dispatch global toasts or errors here
    return Promise.reject(error);
  }
);

// Menu API
export const getFoodItems = () => api.get('/food-items');

// Orders API
export const getOrders = (params) => api.get('/orders', { params });
export const createOrder = (orderData) => api.post('/orders', orderData);
export const getOrderDetails = (id) => api.get(`/orders/${id}`);
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status });
export const cancelOrder = (id) => api.delete(`/orders/${id}`);
export const getDashboardStats = () => api.get('/orders/stats');
export const getLifecycleStats = () => api.get('/orders/lifecycle');

// Kitchen API
export const getKitchenOrders = () => api.get('/kitchen/orders');
export const updateKitchenOrderStatus = (id, status) => api.put(`/kitchen/orders/${id}/status`, { status });
export const getKitchenStations = () => api.get('/kitchen/stations');

// Delivery API
export const getDeliveryOrders = () => api.get('/delivery/orders');
export const assignDeliveryDriver = (orderId, driverId) => api.put(`/delivery/orders/${orderId}/assign`, { driverId });
export const getDeliveryDrivers = () => api.get('/delivery/drivers');

// Payments API
export const processPayment = (paymentData) => api.post('/payments', paymentData);
export const getPaymentStatus = (id) => api.get(`/payments/${id}`);
export const confirmUpiPayment = (orderId) => api.post(`/payments/confirm/${orderId}`);

// Notifications API
export const getNotifications = () => api.get('/notifications');
export const markNotificationRead = (id) => api.put(`/notifications/${id}/read`);
export const markAllNotificationsRead = () => api.put('/notifications/read-all');

// Workflow API
export const getWorkflowStatus = (orderId) => api.get(`/workflow/${orderId}`);
export const retryWorkflowStep = (orderId) => api.post(`/workflow/${orderId}/retry`);

// Analytics API
export const getRevenueAnalytics = () => api.get('/analytics/revenue');
export const getPopularItemsAnalytics = () => api.get('/analytics/popular-items');
export const getPeakHoursAnalytics = () => api.get('/analytics/peak-hours');

// System Monitoring API
export const getSystemHealth = () => api.get('/system/health');

export default api;

import { useState, useEffect, useRef } from 'react';
import * as api from '../services/api';

export default function useOrders(pollInterval = 2000) {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    activeOrders: 0,
    completedToday: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const prevOrdersRef = useRef([]);

  const fetchOrdersAndStats = async () => {
    try {
      const ordersRes = await api.getOrders();
      const newOrders = ordersRes.data || [];
      setOrders(newOrders);

      // Compute stats dynamically from actual orders
      const activeOrders = newOrders.filter(o =>
        o.status !== 'DELIVERED' && o.status !== 'CANCELLED'
      ).length;
      const completedToday = newOrders.filter(o => o.status === 'DELIVERED').length;
      const revenue = newOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

      // Try to get server-side stats too (may have historical data)
      try {
        const statsRes = await api.getDashboardStats();
        if (statsRes.data) {
          setStats({
            totalOrders: statsRes.data.totalOrders || newOrders.length,
            activeOrders: statsRes.data.activeOrders || activeOrders,
            completedToday: statsRes.data.completedToday || completedToday,
            revenue: statsRes.data.revenue || revenue
          });
        } else {
          setStats({ totalOrders: newOrders.length, activeOrders, completedToday, revenue });
        }
      } catch {
        // Compute from local orders if stats endpoint fails
        setStats({ totalOrders: newOrders.length, activeOrders, completedToday, revenue });
      }

      setError(null);
    } catch (err) {
      console.warn('API error fetching orders:', err);
      setError(err.message || 'Failed to fetch orders');
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchOrdersAndStats().finally(() => setLoading(false));

    const interval = setInterval(() => {
      fetchOrdersAndStats();
    }, pollInterval);

    return () => clearInterval(interval);
  }, [pollInterval]);

  const addOrder = async (orderData) => {
    const res = await api.createOrder(orderData);
    const newOrder = res.data;
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateStatus = async (id, status) => {
    try {
      await api.updateOrderStatus(id, status);
      // Optimistic update
      setOrders(prev =>
        prev.map(o => (o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o))
      );
      // Refresh from server
      fetchOrdersAndStats();
    } catch (err) {
      // Still apply optimistic update locally
      setOrders(prev =>
        prev.map(o => (o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o))
      );
    }
  };

  return { orders, stats, loading, error, addOrder, updateStatus, refetch: fetchOrdersAndStats, prevOrdersRef };
}

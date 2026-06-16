import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import useOrders from '../hooks/useOrders';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const ordersState = useOrders();
  const [notifications, setNotifications] = useState([]);
  const prevOrderMapRef = useRef(new Map());

  // Auto-generate notifications when order statuses change
  useEffect(() => {
    const currentOrders = ordersState.orders;
    if (!currentOrders || currentOrders.length === 0) return;

    const prevMap = prevOrderMapRef.current;
    const newNotifications = [];

    currentOrders.forEach(order => {
      const prevStatus = prevMap.get(order.id);

      // Skip if status hasn't changed or if it's the first load
      if (prevStatus === order.status) return;

      // Only generate notification if we had a previous status (not first load)
      if (prevStatus !== undefined && prevStatus !== order.status) {
        const notif = generateNotification(order, prevStatus);
        if (notif) newNotifications.push(notif);
      }
    });

    // Update the prev map
    const newMap = new Map();
    currentOrders.forEach(o => newMap.set(o.id, o.status));

    // On first load, just populate the map without generating notifications
    if (prevMap.size === 0) {
      prevOrderMapRef.current = newMap;
      return;
    }

    // Detect newly added orders (present in current but not in prev)
    currentOrders.forEach(order => {
      if (!prevMap.has(order.id)) {
        newNotifications.push({
          id: Date.now() + Math.random(),
          type: 'ORDER',
          title: `New Order ${order.id} Placed`,
          message: `${order.customerName} placed a new order worth ₹${((order.totalAmount || 0) * 75).toFixed(0)}`,
          isRead: false,
          createdAt: new Date().toISOString()
        });
      }
    });

    prevOrderMapRef.current = newMap;

    if (newNotifications.length > 0) {
      setNotifications(prev => [...newNotifications, ...prev]);
    }
  }, [ordersState.orders]);

  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  const addNotification = (type, title, message) => {
    const newNotif = {
      id: Date.now(),
      type,
      title,
      message,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <OrderContext.Provider value={{
      ...ordersState,
      notifications,
      unreadNotificationsCount,
      addNotification,
      markRead,
      markAllRead,
      clearNotification
    }}>
      {children}
    </OrderContext.Provider>
  );
}

function generateNotification(order, prevStatus) {
  const statusMessages = {
    'PAYMENT_PROCESSING': {
      type: 'ORDER',
      title: `Payment Processing for ${order.id}`,
      message: `Processing payment for ${order.customerName}'s order.`
    },
    'PAYMENT_SUCCESS': {
      type: 'ORDER',
      title: `Payment Confirmed for ${order.id}`,
      message: `Payment of ₹${((order.totalAmount || 0) * 75).toFixed(0)} confirmed for ${order.customerName}.`
    },
    'KITCHEN_PREPARATION': {
      type: 'ORDER',
      title: `Kitchen Started ${order.id}`,
      message: `Preparation has begun for ${order.customerName}'s order.`
    },
    'FOOD_READY': {
      type: 'ORDER',
      title: `Food Ready for ${order.id}`,
      message: `${order.customerName}'s order is ready for pickup.`
    },
    'OUT_FOR_DELIVERY': {
      type: 'DELIVERY',
      title: `Delivery Dispatched for ${order.id}`,
      message: `${order.customerName}'s order is out for delivery.`
    },
    'DELIVERED': {
      type: 'DELIVERY',
      title: `Order ${order.id} Delivered`,
      message: `${order.customerName}'s order was delivered successfully.`
    },
    'CANCELLED': {
      type: 'CRITICAL',
      title: `Order ${order.id} Cancelled`,
      message: `${order.customerName}'s order has been cancelled.`
    }
  };

  const msg = statusMessages[order.status];
  if (!msg) return null;

  return {
    id: Date.now() + Math.random(),
    ...msg,
    isRead: false,
    createdAt: new Date().toISOString()
  };
}

export function useOrderContext() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrderContext must be used within an OrderProvider');
  }
  return context;
}

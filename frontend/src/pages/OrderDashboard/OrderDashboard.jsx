import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import KPICard from '../../components/ui/KPICard';
import StatusBadge from '../../components/ui/StatusBadge';
import { useOrderContext } from '../../context/OrderContext';

export default function OrderDashboard() {
  const navigate = useNavigate();
  const { orders, stats, updateStatus, loading } = useOrderContext();
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const selectedOrder = orders.find(o => o.id === selectedOrderId) || orders[0];

  const handleRowClick = (id) => {
    setSelectedOrderId(id);
  };

  const handleAdvanceStatus = (order) => {
    const statusFlow = [
      'PLACED',
      'PAYMENT_PROCESSING',
      'PAYMENT_SUCCESS',
      'KITCHEN_PREPARATION',
      'FOOD_READY',
      'OUT_FOR_DELIVERY',
      'DELIVERED'
    ];
    const currentIndex = statusFlow.indexOf(order.status);
    if (currentIndex !== -1 && currentIndex < statusFlow.length - 1) {
      const nextStatus = statusFlow[currentIndex + 1];
      updateStatus(order.id, nextStatus);
    }
  };

  return (
    <MainLayout title="Order Dashboard" isPolling={true}>
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-8">
        <KPICard
          title="Total Orders"
          value={stats.totalOrders}
          subtitle={stats.totalOrders > 0 ? `${stats.totalOrders} total orders` : 'No orders yet'}
          trend={stats.totalOrders > 0 ? 'Active' : ''}
          trendType={stats.totalOrders > 0 ? 'positive' : 'neutral'}
          icon="shopping_cart"
        />
        <KPICard
          title="Active Orders"
          value={stats.activeOrders}
          subtitle={stats.activeOrders > 0 ? 'Processing in pipeline' : 'No active orders'}
          trend="Live"
          trendType="neutral"
          icon="hourglass_empty"
        />
        <KPICard
          title="Completed Today"
          value={stats.completedToday}
          subtitle={stats.completedToday > 0 ? 'Delivered successfully' : 'No deliveries yet'}
          trend={stats.completedToday > 0 ? 'Active' : ''}
          trendType="positive"
          icon="check_circle"
        />
        <KPICard
          title="Revenue (INR)"
          value={`₹${(stats.revenue * 75).toLocaleString()}`}
          subtitle={stats.revenue > 0 ? 'Gross sales volume' : 'No revenue yet'}
          trend={stats.revenue > 0 ? 'Active' : ''}
          trendType="positive"
          icon="payments"
        />
      </div>

      {/* Main Grid: Orders Table + Details Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Table Panel (8-cols) */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/20">
            <div>
              <h3 className="text-md font-bold text-primary">Active Tickets</h3>
              <p className="text-xs text-on-surface-variant">Real-time status of orders in fulfillment</p>
            </div>
            <button
              onClick={() => navigate('/orders')}
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
            >
              Manage All
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low/50 text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {orders.map((order) => {
                  const isSelected = selectedOrder && selectedOrder.id === order.id;
                  return (
                    <tr
                      key={order.id}
                      onClick={() => handleRowClick(order.id)}
                      className={`cursor-pointer transition-colors hover:bg-surface-container-low/30 ${
                        isSelected ? 'bg-surface-container-low' : ''
                      }`}
                    >
                      <td className="p-4 font-bold text-xs text-primary">{order.id}</td>
                      <td className="p-4 text-xs font-semibold text-on-surface">{order.customerName}</td>
                      <td className="p-4 text-xs text-on-surface-variant max-w-[200px] truncate">
                        {order.items.map(i => `${i.quantity}x ${i.foodItemName}`).join(', ')}
                      </td>
                      <td className="p-4 text-xs font-bold text-on-surface">₹{(order.totalAmount * 75).toFixed(0)}</td>
                      <td className="p-4">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => navigate(`/orders/${order.id}`)}
                            className="p-1 rounded hover:bg-surface-container-high text-on-surface-variant"
                            title="View Details"
                          >
                            <span className="material-symbols-outlined text-sm">visibility</span>
                          </button>
                          <button
                            onClick={() => handleAdvanceStatus(order)}
                            disabled={order.status === 'DELIVERED' || order.status === 'CANCELLED'}
                            className="p-1 rounded hover:bg-surface-container-high text-primary disabled:opacity-30"
                            title="Advance Step"
                          >
                            <span className="material-symbols-outlined text-sm">play_arrow</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Order Detail Sidebar Inspector (4-cols) */}
        {selectedOrder && (
          <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-6">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Ticket Info</span>
                <span className="text-[10px] text-on-surface-variant">{new Date(selectedOrder.createdAt).toLocaleTimeString()}</span>
              </div>
              <h3 className="text-lg font-bold text-primary">{selectedOrder.id}</h3>
              <p className="text-sm font-semibold text-on-surface mt-1">{selectedOrder.customerName}</p>
            </div>

            <div className="h-px bg-outline-variant"></div>

            {/* Stepper progress inside Inspector panel */}
            <div>
              <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Workflow Progress</h4>
              <div className="flex justify-between items-center text-[10px] font-bold text-on-surface-variant mb-2">
                <span>Placed</span>
                <span>Prep</span>
                <span>Ready</span>
                <span>Delivered</span>
              </div>
              <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden flex">
                <div 
                  className={`h-full bg-primary transition-all duration-500`}
                  style={{
                    width: selectedOrder.status === 'PLACED' ? '15%' :
                           selectedOrder.status === 'PAYMENT_PROCESSING' ? '30%' :
                           selectedOrder.status === 'PAYMENT_SUCCESS' ? '45%' :
                           selectedOrder.status === 'KITCHEN_PREPARATION' ? '60%' :
                           selectedOrder.status === 'FOOD_READY' ? '75%' :
                           selectedOrder.status === 'OUT_FOR_DELIVERY' ? '90%' : '100%'
                  }}
                ></div>
              </div>
              <div className="mt-2 text-center">
                <span className="text-xs font-bold text-primary">{selectedOrder.status.replace(/_/g, ' ')}</span>
              </div>
            </div>

            <div className="h-px bg-outline-variant"></div>

            {/* Items detail */}
            <div>
              <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">Items list</h4>
              <div className="space-y-2">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold text-primary">{item.quantity}x </span>
                      <span className="text-on-surface">{item.foodItemName}</span>
                    </div>
                    <span className="font-semibold text-on-surface">₹{(item.totalPrice * 75).toFixed(0)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-outline-variant"></div>

            {/* Pricing details */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span>₹{(selectedOrder.subtotal * 75).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Tax & Fees</span>
                <span>₹{(selectedOrder.tax * 75).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Delivery Fee</span>
                <span>₹{(selectedOrder.deliveryFee * 75).toFixed(0)}</span>
              </div>
              <div className="h-px bg-outline-variant/60 my-1"></div>
              <div className="flex justify-between font-bold text-sm text-primary">
                <span>Total</span>
                <span>₹{(selectedOrder.totalAmount * 75).toFixed(0)}</span>
              </div>
            </div>

            {/* Quick action buttons for selected ticket */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={() => navigate(`/orders/${selectedOrder.id}`)}
                className="py-2.5 bg-surface border border-outline-variant text-primary font-bold rounded-xl text-xs hover:bg-surface-container-low transition-all"
              >
                Full Details
              </button>
              <button
                onClick={() => handleAdvanceStatus(selectedOrder)}
                disabled={selectedOrder.status === 'DELIVERED' || selectedOrder.status === 'CANCELLED'}
                className="py-2.5 bg-primary text-white font-bold rounded-xl text-xs hover:bg-primary/95 transition-all disabled:opacity-50"
              >
                Advance Step
              </button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

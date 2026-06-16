import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import StatusBadge from '../../components/ui/StatusBadge';
import { useOrderContext } from '../../context/OrderContext';

const KANBAN_COLUMNS = [
  { id: 'PLACED', title: 'Placed', statuses: ['PLACED'] },
  { id: 'PROCESSING', title: 'Payment Processing', statuses: ['PAYMENT_PROCESSING', 'PAYMENT_SUCCESS'] },
  { id: 'PREPARING', title: 'Kitchen Prep', statuses: ['KITCHEN_PREPARATION', 'FOOD_READY'] },
  { id: 'DELIVERING', title: 'Out for Delivery', statuses: ['OUT_FOR_DELIVERY'] },
  { id: 'COMPLETED', title: 'Delivered', statuses: ['DELIVERED', 'CANCELLED'] }
];

export default function OrderManagement() {
  const navigate = useNavigate();
  const { orders, updateStatus } = useOrderContext();

  const [viewMode, setViewMode] = useState('TABLE'); // TABLE or KANBAN
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDragStart = (e, orderId) => {
    e.dataTransfer.setData('orderId', orderId);
  };

  const handleDrop = (e, targetColumnId) => {
    const orderId = e.dataTransfer.getData('orderId');
    // Map column ID to direct status change
    let newStatus = 'PLACED';
    if (targetColumnId === 'PLACED') newStatus = 'PLACED';
    if (targetColumnId === 'PROCESSING') newStatus = 'PAYMENT_PROCESSING';
    if (targetColumnId === 'PREPARING') newStatus = 'KITCHEN_PREPARATION';
    if (targetColumnId === 'DELIVERING') newStatus = 'OUT_FOR_DELIVERY';
    if (targetColumnId === 'COMPLETED') newStatus = 'DELIVERED';
    
    updateStatus(orderId, newStatus);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <MainLayout title="Order Management" showNewOrderButton={true} isPolling={false}>
      {/* Header controls, Search, filter and view toggle */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-surface-container-lowest border border-outline-variant p-4 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-md">
              search
            </span>
            <input
              type="text"
              placeholder="Search by ID or customer..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline-variant text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-surface"
            />
          </div>

          {/* Status filter dropdown */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-outline-variant bg-surface text-xs focus:outline-none focus:border-primary cursor-pointer w-full md:w-auto"
          >
            <option value="ALL">All Statuses</option>
            <option value="PLACED">Placed</option>
            <option value="PAYMENT_PROCESSING">Payment Processing</option>
            <option value="KITCHEN_PREPARATION">Preparing</option>
            <option value="FOOD_READY">Food Ready</option>
            <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        {/* View Toggle */}
        <div className="flex rounded-xl bg-surface-container-low p-1 border border-outline-variant">
          <button
            onClick={() => setViewMode('TABLE')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'TABLE' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-sm">view_list</span>
            Table View
          </button>
          <button
            onClick={() => setViewMode('KANBAN')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'KANBAN' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-sm">view_kanban</span>
            Kanban Board
          </button>
        </div>
      </div>

      {/* View Content */}
      {viewMode === 'TABLE' ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low/30 text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Created At</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-xs text-on-surface-variant italic">
                      No matching orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map(order => (
                    <tr key={order.id} className="hover:bg-surface-container-low/20 transition-colors">
                      <td className="p-4 font-bold text-xs text-primary">{order.id}</td>
                      <td className="p-4 text-xs font-semibold text-on-surface">{order.customerName}</td>
                      <td className="p-4 text-xs text-on-surface-variant">
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </td>
                      <td className="p-4 text-xs text-on-surface-variant max-w-[200px] truncate">
                        {order.items.map(i => `${i.quantity}x ${i.foodItemName}`).join(', ')}
                      </td>
                      <td className="p-4 text-xs font-bold text-on-surface">₹{(order.totalAmount * 75).toFixed(0)}</td>
                      <td className="p-4">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="p-4 text-right">
                        <select
                          value={order.status}
                          onChange={e => updateStatus(order.id, e.target.value)}
                          className="px-2 py-1 border border-outline-variant bg-surface rounded-lg text-[10px] font-semibold focus:outline-none cursor-pointer"
                        >
                          <option value="PLACED">Placed</option>
                          <option value="PAYMENT_PROCESSING">Pay Processing</option>
                          <option value="PAYMENT_SUCCESS">Pay Success</option>
                          <option value="KITCHEN_PREPARATION">Preparing</option>
                          <option value="FOOD_READY">Food Ready</option>
                          <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                          <option value="DELIVERED">Delivered</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Kanban View */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {KANBAN_COLUMNS.map(column => {
            const columnOrders = filteredOrders.filter(o => column.statuses.includes(o.status));
            return (
              <div
                key={column.id}
                onDragOver={handleDragOver}
                onDrop={e => handleDrop(e, column.id)}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col min-h-[500px]"
              >
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant">
                  <h4 className="text-xs font-bold text-primary">{column.title}</h4>
                  <span className="text-[10px] font-bold bg-surface-container-low px-2 py-0.5 rounded text-on-surface-variant">
                    {columnOrders.length}
                  </span>
                </div>

                <div className="flex-1 flex flex-col gap-3 overflow-y-auto">
                  {columnOrders.map(order => (
                    <div
                      key={order.id}
                      draggable
                      onDragStart={e => handleDragStart(e, order.id)}
                      onClick={() => navigate(`/orders/${order.id}`)}
                      className="border border-outline-variant rounded-xl p-3 bg-surface hover:shadow-md cursor-grab active:cursor-grabbing transition-all select-none"
                    >
                      <div className="flex justify-between items-baseline mb-2">
                        <span className="text-[10px] font-bold text-primary">{order.id}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          order.priority === 'EXPRESS' ? 'bg-error-container text-on-error-container' : 'bg-surface-container-high text-on-surface-variant'
                        }`}>
                          {order.priority}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-on-surface line-clamp-1">{order.customerName}</p>
                      <p className="text-[10px] text-on-surface-variant mt-1 line-clamp-2">
                        {order.items.map(i => `${i.quantity}x ${i.foodItemName}`).join(', ')}
                      </p>
                      <div className="flex justify-between items-center mt-3 pt-2 border-t border-outline-variant/65">
                        <span className="text-xs font-bold text-on-surface">₹{(order.totalAmount * 75).toFixed(0)}</span>
                        <span className="text-[9px] text-on-surface-variant">{new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                    </div>
                  ))}
                  {columnOrders.length === 0 && (
                    <div className="flex-1 flex items-center justify-center border-2 border-dashed border-outline-variant/40 rounded-xl p-4">
                      <span className="text-[10px] text-on-surface-variant/70 italic text-center">Drag tickets here</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </MainLayout>
  );
}

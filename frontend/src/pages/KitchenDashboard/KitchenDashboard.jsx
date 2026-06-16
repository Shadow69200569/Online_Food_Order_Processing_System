import React, { useState, useEffect } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import StatusBadge from '../../components/ui/StatusBadge';
import { useOrderContext } from '../../context/OrderContext';
import * as api from '../../services/api';

export default function KitchenDashboard() {
  const { orders, updateStatus } = useOrderContext();
  const [stations, setStations] = useState([]);

  const getNewOrders = () => orders.filter(o => o.status === 'PLACED' || o.status === 'PAYMENT_SUCCESS');
  const getPreparingOrders = () => orders.filter(o => o.status === 'KITCHEN_PREPARATION');
  const getReadyOrders = () => orders.filter(o => o.status === 'FOOD_READY');

  const handleStartPreparation = (id) => {
    updateStatus(id, 'KITCHEN_PREPARATION');
  };

  const handleMarkReady = (id) => {
    updateStatus(id, 'FOOD_READY');
  };

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const res = await api.getKitchenStations();
        if (res.data && res.data.length > 0) {
          setStations(res.data);
        }
      } catch (err) {
        console.warn('API error fetching kitchen stations, using fallback state', err);
      }
    };
    fetchStations();
    const interval = setInterval(fetchStations, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <MainLayout title="Kitchen Terminal" showNewOrderButton={false} isPolling={true}>
      {/* Kitchen KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-8">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Queue Depth</span>
            <span className="text-2xl font-bold text-primary">{getNewOrders().length} Tickets</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">pending_actions</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Preparing</span>
            <span className="text-2xl font-bold text-tertiary-container">{getPreparingOrders().length} Tickets</span>
          </div>
          <span className="material-symbols-outlined text-tertiary-container text-2xl">soup_kitchen</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Ready for Pickup</span>
            <span className="text-2xl font-bold text-secondary">{getReadyOrders().length} Tickets</span>
          </div>
          <span className="material-symbols-outlined text-secondary text-2xl">check_box</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Total Active</span>
            <span className="text-2xl font-bold text-primary">{orders.filter(o => o.status !== 'DELIVERED' && o.status !== 'CANCELLED').length} Tickets</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">restaurant</span>
        </div>
      </div>

      {/* Main Grid split: Stations & Active Tickets Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Kanban Board columns (8-cols) */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* New Orders Column */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col min-h-[450px]">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant">
              <h4 className="text-xs font-bold text-primary uppercase">New Orders</h4>
              <span className="text-[10px] font-bold bg-surface-container-low px-2 py-0.5 rounded text-on-surface-variant">
                {getNewOrders().length}
              </span>
            </div>
            <div className="flex-grow flex flex-col gap-3">
              {getNewOrders().map(order => (
                <div key={order.id} className="border border-outline-variant rounded-xl p-4 bg-surface hover:shadow-sm">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-bold text-primary">{order.id}</span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      order.priority === 'EXPRESS' ? 'bg-error-container text-on-error-container' : 'bg-surface-container-high text-on-surface-variant'
                    }`}>
                      {order.priority}
                    </span>
                  </div>
                  <h5 className="text-xs font-bold text-on-surface mb-2">{order.customerName}</h5>
                  <div className="space-y-1 text-[11px] text-on-surface-variant mb-4">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="font-semibold">{item.quantity}x {item.foodItemName}</p>
                    ))}
                  </div>
                  <button
                    onClick={() => handleStartPreparation(order.id)}
                    className="w-full py-2 bg-primary text-white text-xs font-semibold rounded-lg hover:bg-primary/95 transition-all flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">soup_kitchen</span>
                    Start Cooking
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Preparing Column */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col min-h-[450px]">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant">
              <h4 className="text-xs font-bold text-tertiary-container uppercase">Preparing</h4>
              <span className="text-[10px] font-bold bg-surface-container-low px-2 py-0.5 rounded text-on-surface-variant">
                {getPreparingOrders().length}
              </span>
            </div>
            <div className="flex-grow flex flex-col gap-3">
              {getPreparingOrders().map(order => (
                <div key={order.id} className="border border-outline-variant rounded-xl p-4 bg-surface hover:shadow-sm">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-bold text-primary">{order.id}</span>
                    <span className="text-[9px] font-bold text-error animate-pulse">COOKING</span>
                  </div>
                  <h5 className="text-xs font-bold text-on-surface mb-2">{order.customerName}</h5>
                  <div className="space-y-1 text-[11px] text-on-surface-variant mb-4">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="font-semibold">{item.quantity}x {item.foodItemName}</p>
                    ))}
                  </div>
                  <button
                    onClick={() => handleMarkReady(order.id)}
                    className="w-full py-2 bg-secondary text-white text-xs font-semibold rounded-lg hover:bg-secondary/95 transition-all flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">check</span>
                    Mark as Ready
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Ready Column */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col min-h-[450px]">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant">
              <h4 className="text-xs font-bold text-secondary uppercase">Ready for Pickup</h4>
              <span className="text-[10px] font-bold bg-surface-container-low px-2 py-0.5 rounded text-on-surface-variant">
                {getReadyOrders().length}
              </span>
            </div>
            <div className="flex-grow flex flex-col gap-3">
              {getReadyOrders().map(order => (
                <div key={order.id} className="border border-outline-variant rounded-xl p-4 bg-surface hover:shadow-sm opacity-85">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-bold text-primary">{order.id}</span>
                    <span className="text-[9px] font-bold text-secondary">READY</span>
                  </div>
                  <h5 className="text-xs font-bold text-on-surface mb-2">{order.customerName}</h5>
                  <div className="space-y-1 text-[11px] text-on-surface-variant mb-4">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="font-semibold">{item.quantity}x {item.foodItemName}</p>
                    ))}
                  </div>
                  <div className="text-center p-2 rounded bg-surface-container-low text-[10px] font-bold text-on-surface-variant">
                    Awaiting courier pickup
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kitchen Stations List (4-cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Prep Stations</h4>
          <div className="space-y-4">
            {stations.map((station, idx) => {
              const assignedOrder = getPreparingOrders()[idx % Math.max(1, getPreparingOrders().length)];
              const isStationActive = assignedOrder || station.activeTickets > 0;
              return (
                <div key={station.id} className="border border-outline-variant rounded-xl p-4 bg-surface">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-primary">{station.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      isStationActive 
                        ? 'bg-secondary-container/20 text-on-secondary-container' 
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}>
                      {isStationActive ? 'ACTIVE' : 'IDLE'}
                    </span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="text-[11px] font-medium text-on-surface-variant">Chef: <span className="font-bold text-on-surface">{station.chef || 'TBD'}</span></p>
                    {isStationActive && assignedOrder ? (
                      <>
                        <p className="font-semibold text-on-surface-variant">
                          Active Ticket: <span className="text-primary font-bold">{assignedOrder.id}</span>
                        </p>
                        <p className="text-on-surface">Dish: {assignedOrder.items.map(i => `${i.quantity}x ${i.foodItemName}`).join(', ')}</p>
                      </>
                    ) : (
                      <p className="text-xs italic text-on-surface-variant/70">Idle — Awaiting workload</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

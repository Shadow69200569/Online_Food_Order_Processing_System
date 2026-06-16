import React, { useState, useEffect } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import StatusBadge from '../../components/ui/StatusBadge';
import { useOrderContext } from '../../context/OrderContext';
import * as api from '../../services/api';

export default function DeliveryDashboard() {
  const { orders, updateStatus } = useOrderContext();
  const [drivers, setDrivers] = useState([]);

  const getActiveDeliveries = () => orders.filter(o => o.status === 'OUT_FOR_DELIVERY');
  const getPendingPickup = () => orders.filter(o => o.status === 'FOOD_READY');

  const handleDispatch = (id) => {
    updateStatus(id, 'OUT_FOR_DELIVERY');
  };

  const handleDeliver = (id) => {
    updateStatus(id, 'DELIVERED');
  };

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await api.getDeliveryDrivers();
        if (res.data && res.data.length > 0) {
          const mapped = res.data.map(d => ({
            id: d.id,
            name: d.name,
            status: d.status === 'BUSY' ? 'ON_ROAD' : 'AWAITING_JOB',
            rating: d.rating || 0,
            deliveriesToday: d.deliveriesToday || 0,
            avgTime: d.avgTime || '—'
          }));
          setDrivers(mapped);
        }
      } catch (err) {
        console.warn('API error fetching drivers, using fallback telemetry state', err);
      }
    };

    fetchDrivers();
    const interval = setInterval(fetchDrivers, 5000);
    return () => clearInterval(interval);
  }, [orders]);

  return (
    <MainLayout title="Delivery Hub" showNewOrderButton={false} isPolling={true}>
      {/* Delivery KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-8">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Active Transits</span>
            <span className="text-2xl font-bold text-primary">{getActiveDeliveries().length} Drivers</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">route</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Pending Pickups</span>
            <span className="text-2xl font-bold text-tertiary-container">{getPendingPickup().length} Tickets</span>
          </div>
          <span className="material-symbols-outlined text-tertiary-container text-2xl">pending_actions</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Delivered Today</span>
            <span className="text-2xl font-bold text-secondary">{orders.filter(o => o.status === 'DELIVERED').length} Orders</span>
          </div>
          <span className="material-symbols-outlined text-secondary text-2xl">check_circle</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Avg Transit Time</span>
            <span className="text-2xl font-bold text-primary">{(() => { const delivered = orders.filter(o => o.status === 'DELIVERED' && o.createdAt && o.updatedAt); if (delivered.length === 0) return '0'; const avg = delivered.reduce((sum, o) => sum + (new Date(o.updatedAt) - new Date(o.createdAt)) / 60000, 0) / delivered.length; return avg.toFixed(0); })()} Minutes</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
        </div>
      </div>

      {/* Main Delivery Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left column - Queue + Map (8-cols) */}
        <div className="lg:col-span-8 flex flex-col gap-gutter">
          {/* Map Simulation */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Live Delivery Map</h3>
            <div className="w-full h-64 bg-primary/5 rounded-xl border border-outline-variant/60 flex items-center justify-center relative overflow-hidden">
              {/* Map grid decoration */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:24px_24px] opacity-[0.02]"></div>
              
              {/* Hotspots / coordinates */}
              <div className="absolute w-6 h-6 rounded-full bg-primary/20 border border-primary animate-ping"></div>
              <div className="absolute w-3 h-3 rounded-full bg-primary"></div>
              
              <div className="absolute top-1/4 left-1/3 w-2.5 h-2.5 rounded-full bg-secondary"></div>
              <div className="absolute bottom-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-tertiary-container"></div>
              
              <span className="text-xs text-on-surface-variant font-medium bg-white px-3 py-1.5 rounded-full border border-outline-variant/60 shadow-sm z-10 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                {(() => { const active = orders.find(o => o.status === 'OUT_FOR_DELIVERY'); return active ? `${active.customerName}'s order ${active.id} is in transit` : 'No active deliveries'; })()}
              </span>
            </div>
          </div>

          {/* Active Deliveries / Ready list */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant">
              <h3 className="text-md font-bold text-primary">Fulfillment Queue</h3>
              <p className="text-xs text-on-surface-variant">Manage food pickups and transit dispatches</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low/30 text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Address</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/60">
                  {/* Pickups */}
                  {getPendingPickup().map(order => (
                    <tr key={order.id} className="hover:bg-surface-container-low/20 transition-colors">
                      <td className="p-4 font-bold text-xs text-primary">{order.id}</td>
                      <td className="p-4 text-xs font-semibold text-on-surface">{order.customerName}</td>
                      <td className="p-4 text-xs text-on-surface-variant max-w-[200px] truncate">{order.deliveryAddress}</td>
                      <td className="p-4">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDispatch(order.id)}
                          className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary/95 transition-all flex items-center gap-1 ml-auto"
                        >
                          <span className="material-symbols-outlined text-[14px]">local_shipping</span>
                          Dispatch Rider
                        </button>
                      </td>
                    </tr>
                  ))}

                  {/* Transits */}
                  {getActiveDeliveries().map(order => (
                    <tr key={order.id} className="hover:bg-surface-container-low/20 transition-colors bg-surface-container-low/10">
                      <td className="p-4 font-bold text-xs text-primary">{order.id}</td>
                      <td className="p-4 text-xs font-semibold text-on-surface">{order.customerName}</td>
                      <td className="p-4 text-xs text-on-surface-variant max-w-[200px] truncate">{order.deliveryAddress}</td>
                      <td className="p-4">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDeliver(order.id)}
                          className="px-3 py-1.5 bg-secondary text-white text-xs font-bold rounded-lg hover:bg-secondary/95 transition-all flex items-center gap-1 ml-auto"
                        >
                          <span className="material-symbols-outlined text-[14px]">done</span>
                          Mark Delivered
                        </button>
                      </td>
                    </tr>
                  ))}

                  {getPendingPickup().length === 0 && getActiveDeliveries().length === 0 && (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-xs text-on-surface-variant italic">
                        No orders in transit or ready for pickup.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right column - Drivers performance (4-cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4 font-title-md">Driver Registry</h4>
          <div className="space-y-4">
            {drivers.map(driver => (
              <div key={driver.id} className="border border-outline-variant rounded-xl p-4 bg-surface flex justify-between items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-primary">{driver.name}</span>
                    <span className={`w-2 h-2 rounded-full ${
                      driver.status === 'ON_ROAD' ? 'bg-secondary' : 
                      driver.status === 'AWAITING_JOB' ? 'bg-primary' : 'bg-outline'
                    }`}></span>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-[11px] text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-bold">{driver.rating}</span>
                    <span className="mx-1">•</span>
                    <span>{driver.deliveriesToday} done today</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider bg-surface-container-high px-2 py-0.5 rounded block">
                    {driver.status.replace(/_/g, ' ')}
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-semibold mt-1 block">Avg: {driver.avgTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

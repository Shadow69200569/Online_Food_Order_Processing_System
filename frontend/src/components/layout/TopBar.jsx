import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrderContext } from '../../context/OrderContext';

export default function TopBar({ title, showNewOrderButton = true, isPolling = true }) {
  const navigate = useNavigate();
  const { unreadNotificationsCount } = useOrderContext();

  return (
    <header className="h-16 border-b border-outline-variant bg-surface-container-lowest flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-on-surface tracking-tight">{title}</h2>
        {isPolling && (
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-secondary-container text-on-secondary-container border border-secondary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
            LIVE SYNC
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Global Search */}
        <div className="relative w-64">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-md">
            search
          </span>
          <input
            type="text"
            placeholder="Search orders, tickets..."
            className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-outline-variant text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-surface"
          />
        </div>

        {/* Action Button */}
        {showNewOrderButton && (
          <button
            onClick={() => navigate('/orders/new')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-semibold hover:bg-primary/95 hover:shadow-md transition-all active:scale-95 duration-150"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Create Order
          </button>
        )}

        <div className="h-6 w-px bg-outline-variant"></div>

        {/* Notifications and Profile */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/notifications')}
            className="w-9 h-9 rounded-xl border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors relative"
          >
            <span className="material-symbols-outlined text-md">notifications</span>
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-error border border-white"></span>
            )}
          </button>
          
          <button className="w-9 h-9 rounded-xl border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors">
            <span className="material-symbols-outlined text-md">help</span>
          </button>

          <div className="w-8 h-8 rounded-xl bg-surface-dim border border-outline-variant overflow-hidden flex items-center justify-center font-bold text-xs text-primary">
            AD
          </div>
        </div>
      </div>
    </header>
  );
}

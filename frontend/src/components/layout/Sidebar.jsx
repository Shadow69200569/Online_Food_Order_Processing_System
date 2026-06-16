import React from 'react';
import { NavLink } from 'react-router-dom';
import { useOrderContext } from '../../context/OrderContext';

const navItems = [
  { path: '/', label: 'Overview', icon: 'dashboard' },
  { path: '/orders', label: 'Orders', icon: 'shopping_cart' },
  { path: '/workflow', label: 'Workflow Tracking', icon: 'account_tree' },
  { path: '/kitchen', label: 'Kitchen Terminal', icon: 'soup_kitchen' },
  { path: '/delivery', label: 'Delivery Service', icon: 'local_shipping' },
  { path: '/analytics', label: 'Analytics Insights', icon: 'analytics' },
  { path: '/notifications', label: 'Notifications', icon: 'notifications', badge: true },
  { path: '/monitoring', label: 'System Health', icon: 'monitor_heart' }
];

export default function Sidebar() {
  const { notifications } = useOrderContext();
  const unreadNotificationsCount = notifications ? notifications.filter(n => !n.isRead).length : 0;

  return (
    <aside className="w-64 bg-surface-container-lowest border-r border-outline-variant flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-outline-variant flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
          <span className="material-symbols-outlined text-lg">restaurant</span>
        </div>
        <div>
          <h1 className="text-md font-bold text-on-surface tracking-tight leading-none">Saffron & Spice</h1>
          <span className="text-xs text-on-surface-variant font-medium">Enterprise Portal</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-surface-container-low text-primary border-l-4 border-primary font-semibold shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-low/50 hover:text-on-surface'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </div>
            {item.badge && unreadNotificationsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-error text-white text-[10px] flex items-center justify-center font-bold">
                {unreadNotificationsCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-outline-variant bg-surface-container-low/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary">
            SS
          </div>
          <div>
            <p className="text-sm font-semibold text-on-surface">Admin Terminal</p>
            <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-wider">Kitchen Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

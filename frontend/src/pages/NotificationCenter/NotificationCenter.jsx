import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import { useOrderContext } from '../../context/OrderContext';

export default function NotificationCenter() {
  const { notifications, markRead, markAllRead, clearNotification } = useOrderContext();
  const [activeTab, setActiveTab] = useState('ALL');

  const filteredNotifs = notifications.filter(n => {
    if (activeTab === 'ALL') return true;
    return n.type === activeTab;
  });

  const getUnreadCount = (type) => {
    if (type === 'ALL') return notifications.filter(n => !n.isRead).length;
    return notifications.filter(n => n.type === type && !n.isRead).length;
  };

  return (
    <MainLayout title="Notification Center" showNewOrderButton={false} isPolling={true}>
      {/* Alert Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-8">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Total Unread</span>
            <span className="text-2xl font-bold text-primary">{getUnreadCount('ALL')} Alerts</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">notifications</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Kitchen Incidents</span>
            <span className="text-2xl font-bold text-tertiary-container">{getUnreadCount('CRITICAL')} Active</span>
          </div>
          <span className="material-symbols-outlined text-tertiary-container text-2xl">report</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Orders alerts</span>
            <span className="text-2xl font-bold text-secondary">{getUnreadCount('ORDER')} Unread</span>
          </div>
          <span className="material-symbols-outlined text-secondary text-2xl">shopping_cart</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Delivery updates</span>
            <span className="text-2xl font-bold text-primary">{getUnreadCount('DELIVERY')} Unread</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">local_shipping</span>
        </div>
      </div>

      {/* Main Notification Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Side Notification List (8-cols) */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
          {/* Header Actions */}
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/20">
            <div>
              <h3 className="text-md font-bold text-primary">Recent Notifications</h3>
              <p className="text-xs text-on-surface-variant">Real-time alerts triggered by system triggers</p>
            </div>
            <button
              onClick={markAllRead}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Mark all as read
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex border-b border-outline-variant px-4 bg-surface">
            {['ALL', 'CRITICAL', 'ORDER', 'DELIVERY'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-xs font-bold transition-all relative ${
                  activeTab === tab 
                    ? 'text-primary' 
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab === 'ALL' ? 'All Alerts' : tab}
                {getUnreadCount(tab) > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.2 bg-error text-white text-[9px] font-bold rounded-full">
                    {getUnreadCount(tab)}
                  </span>
                )}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>
                )}
              </button>
            ))}
          </div>

          {/* List Content */}
          <div className="divide-y divide-outline-variant/60">
            {filteredNotifs.length === 0 ? (
              <div className="p-8 text-center text-xs text-on-surface-variant italic">
                You've cleared all alerts in this category.
              </div>
            ) : (
              filteredNotifs.map(notif => (
                <div
                  key={notif.id}
                  className={`p-4 flex gap-4 transition-all relative group ${
                    notif.isRead ? 'opacity-75 bg-transparent' : 'bg-primary/5'
                  }`}
                >
                  {/* Left Side Icon Indicator */}
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                    notif.type === 'CRITICAL' ? 'bg-error-container border-error/20 text-on-error-container' :
                    notif.type === 'ORDER' ? 'bg-secondary-container/20 border-secondary/20 text-on-secondary-container' :
                    'bg-surface-container-high border-outline-variant text-primary'
                  }`}>
                    <span className="material-symbols-outlined text-[18px]">
                      {notif.type === 'CRITICAL' ? 'report' : 
                       notif.type === 'ORDER' ? 'shopping_bag' : 'local_shipping'}
                    </span>
                  </div>

                  {/* Body details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h5 className="text-xs font-bold text-on-surface truncate">{notif.title}</h5>
                      <span className="text-[10px] text-on-surface-variant whitespace-nowrap">
                        {new Date(notif.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant/90 leading-relaxed">{notif.message}</p>
                  </div>

                  {/* Hover action overlay buttons */}
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-l from-white pl-4 absolute right-4 top-1/2 -translate-y-1/2 h-full justify-end">
                    {!notif.isRead && (
                      <button
                        onClick={() => markRead(notif.id)}
                        className="p-1 rounded hover:bg-surface-container-high text-secondary"
                        title="Mark Read"
                      >
                        <span className="material-symbols-outlined text-sm">done</span>
                      </button>
                    )}
                    <button
                      onClick={() => clearNotification(notif.id)}
                      className="p-1 rounded hover:bg-surface-container-high text-on-surface-variant"
                      title="Dismiss"
                    >
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right side Detail Guidelines (4-cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Operations Alerts Policy</h4>
          <div className="text-xs text-on-surface-variant space-y-4 leading-relaxed">
            <div>
              <h5 className="font-bold text-primary mb-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                Critical Priority
              </h5>
              <p>Triggered on kitchen printing failures or Postgres db load levels. Must be verified and cleared within 5 mins.</p>
            </div>
            <div>
              <h5 className="font-bold text-primary mb-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                Order Pipelines
              </h5>
              <p>Events dispatched via ActiveMQ on customer creation forms. Automatically cleared upon successful kitchen assignment.</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

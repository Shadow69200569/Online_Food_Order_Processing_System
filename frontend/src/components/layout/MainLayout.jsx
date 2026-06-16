import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function MainLayout({ children, title, showNewOrderButton = true, isPolling = true }) {
  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title={title} showNewOrderButton={showNewOrderButton} isPolling={isPolling} />
        <main className="flex-1 p-8 max-w-max-width w-full mx-auto overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

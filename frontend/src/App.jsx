import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';

// Pages
import OrderDashboard from './pages/OrderDashboard/OrderDashboard';
import OrderCreation from './pages/OrderCreation/OrderCreation';
import OrderDetails from './pages/OrderDetails/OrderDetails';
import OrderManagement from './pages/OrderManagement/OrderManagement';
import KitchenDashboard from './pages/KitchenDashboard/KitchenDashboard';
import DeliveryDashboard from './pages/DeliveryDashboard/DeliveryDashboard';
import WorkflowTracking from './pages/WorkflowTracking/WorkflowTracking';
import PaymentProcessing from './pages/PaymentProcessing/PaymentProcessing';
import NotificationCenter from './pages/NotificationCenter/NotificationCenter';
import ExecutiveInsights from './pages/ExecutiveInsights/ExecutiveInsights';
import SystemMonitoring from './pages/SystemMonitoring/SystemMonitoring';

export default function App() {
  return (
    <Router>
      <OrderProvider>
        <Routes>
          <Route path="/" element={<OrderDashboard />} />
          <Route path="/orders" element={<OrderManagement />} />
          <Route path="/orders/new" element={<OrderCreation />} />
          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route path="/kitchen" element={<KitchenDashboard />} />
          <Route path="/delivery" element={<DeliveryDashboard />} />
          <Route path="/workflow" element={<WorkflowTracking />} />
          <Route path="/analytics" element={<ExecutiveInsights />} />
          <Route path="/notifications" element={<NotificationCenter />} />
          <Route path="/monitoring" element={<SystemMonitoring />} />
        </Routes>
      </OrderProvider>
    </Router>
  );
}

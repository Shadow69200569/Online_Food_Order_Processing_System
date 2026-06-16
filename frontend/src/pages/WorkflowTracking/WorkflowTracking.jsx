import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import { useOrderContext } from '../../context/OrderContext';

const WORKFLOW_NODES = [
  { id: '1', name: 'Order Placed', code: 'PLACED', desc: 'Order ticket registered in DB' },
  { id: '2', name: 'Payment Validated', code: 'PAYMENT_SUCCESS', desc: 'Transaction approved in gateway' },
  { id: '3', name: 'Kitchen Dispatch', code: 'KITCHEN_PREPARATION', desc: 'Ingredients prepped & station assigned' },
  { id: '4', name: 'Quality Assurance', code: 'FOOD_READY', desc: 'Food quality & recipe standards check' },
  { id: '5', name: 'Delivery Dispatch', code: 'OUT_FOR_DELIVERY', desc: 'Assigned to driver & routed' },
  { id: '6', name: 'Delivered', code: 'DELIVERED', desc: 'Rider confirmed delivery signature' }
];

export default function WorkflowTracking() {
  const { orders, updateStatus } = useOrderContext();
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || null);
  const [retryingOrderId, setRetryingOrderId] = useState(null);

  const selectedOrder = orders.find(o => o.id === selectedOrderId) || orders[0];

  const handleRetry = (orderId) => {
    setRetryingOrderId(orderId);
    setTimeout(() => {
      // Transition from payment processing or failed back to success / preparation
      updateStatus(orderId, 'KITCHEN_PREPARATION');
      setRetryingOrderId(null);
    }, 1500);
  };

  const getStepStatus = (order, stepCode) => {
    if (!order) return 'pending';
    const statusFlow = ['PLACED', 'PAYMENT_PROCESSING', 'PAYMENT_SUCCESS', 'KITCHEN_PREPARATION', 'FOOD_READY', 'OUT_FOR_DELIVERY', 'DELIVERED'];
    const currentIdx = statusFlow.indexOf(order.status);
    const stepIdx = statusFlow.indexOf(stepCode);

    if (order.status === 'CANCELLED') {
      return 'failed';
    }

    if (order.status === stepCode) return 'active';
    if (order.status === 'PAYMENT_SUCCESS' && stepCode === 'PAYMENT_PROCESSING') return 'completed';
    if (order.status === 'FOOD_READY' && stepCode === 'KITCHEN_PREPARATION') return 'completed';

    if (currentIdx > stepIdx) return 'completed';
    return 'pending';
  };

  return (
    <MainLayout title="Workflow Monitor" showNewOrderButton={false} isPolling={true}>
      {/* Camunda KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-8">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Active Workflows</span>
            <span className="text-2xl font-bold text-primary">{orders.filter(o => o.status !== 'DELIVERED' && o.status !== 'CANCELLED').length} Instances</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">account_tree</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Completed Today</span>
            <span className="text-2xl font-bold text-secondary">{orders.filter(o => o.status === 'DELIVERED').length} Tasks</span>
          </div>
          <span className="material-symbols-outlined text-secondary text-2xl">task_alt</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Failed Workflows</span>
            <span className="text-2xl font-bold text-error">{orders.filter(o => o.status === 'CANCELLED').length} Incidents</span>
          </div>
          <span className="material-symbols-outlined text-error text-2xl">dangerous</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Avg Cycle Time</span>
            <span className="text-2xl font-bold text-primary">{(() => { const delivered = orders.filter(o => o.status === 'DELIVERED' && o.createdAt && o.updatedAt); if (delivered.length === 0) return '0.0'; const avg = delivered.reduce((sum, o) => sum + (new Date(o.updatedAt) - new Date(o.createdAt)) / 60000, 0) / delivered.length; return avg.toFixed(1); })()} Minutes</span>
          </div>
          <span className="material-symbols-outlined text-primary text-2xl">speed</span>
        </div>
      </div>

      {/* Selected Order Node Stepper View */}
      {selectedOrder && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm mb-8">
          <div className="flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
            <div>
              <span className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Currently Inspecting Instance</span>
              <h3 className="text-md font-bold text-primary">{selectedOrder.id} ({selectedOrder.customerName})</h3>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-surface-container-low border border-outline-variant rounded-full text-primary">
              Camunda Instance ID: <span className="font-mono">prc-v4-{selectedOrder.id}</span>
            </span>
          </div>

          {/* Interactive Stepper Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 relative">
            {WORKFLOW_NODES.map((node, idx) => {
              const nodeStatus = getStepStatus(selectedOrder, node.code);
              return (
                <div
                  key={node.id}
                  className={`border rounded-xl p-4 flex flex-col justify-between h-32 transition-all relative ${
                    nodeStatus === 'completed' ? 'bg-secondary-container/10 border-secondary/30 text-on-secondary-container' :
                    nodeStatus === 'active' ? 'bg-primary/5 border-primary text-primary shadow-sm scale-102 ring-2 ring-primary/10' :
                    nodeStatus === 'failed' ? 'bg-error-container border-error/30 text-on-error-container' :
                    'bg-surface border-outline-variant text-on-surface-variant opacity-60'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-surface-container-high px-1.5 py-0.5 rounded text-on-surface-variant">
                      Node 0{node.id}
                    </span>
                    <span className="material-symbols-outlined text-md">
                      {nodeStatus === 'completed' ? 'check_circle' :
                       nodeStatus === 'active' ? 'sync' :
                       nodeStatus === 'failed' ? 'error' : 'hourglass_empty'}
                    </span>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold leading-tight">{node.name}</h5>
                    <p className="text-[9px] text-on-surface-variant/80 mt-1 leading-normal">{node.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Grid: Process Instances List + Recovery Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Instances Table (8-cols) */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-outline-variant">
            <h3 className="text-md font-bold text-primary">Camunda Process Registry</h3>
            <p className="text-xs text-on-surface-variant">Active JVM process execution tokens</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low/30 text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                  <th className="p-4">Process Def</th>
                  <th className="p-4">Order Ref</th>
                  <th className="p-4">Current Step</th>
                  <th className="p-4">Active Since</th>
                  <th className="p-4 text-right">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {orders.map(order => {
                  const isSelected = selectedOrderId === order.id;
                  return (
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrderId(order.id)}
                      className={`cursor-pointer transition-colors hover:bg-surface-container-low/30 ${
                        isSelected ? 'bg-surface-container-low' : ''
                      }`}
                    >
                      <td className="p-4 font-mono text-[10px] text-on-surface-variant">OrderProcessing_v4</td>
                      <td className="p-4 text-xs font-bold text-primary">{order.id}</td>
                      <td className="p-4 text-xs font-semibold text-on-surface">
                        {order.status.replace(/_/g, ' ')}
                      </td>
                      <td className="p-4 text-xs text-on-surface-variant">
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </td>
                      <td className="p-4 text-right">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          order.status === 'DELIVERED' ? 'bg-secondary-container/20 text-on-secondary-container' :
                          order.status === 'CANCELLED' ? 'bg-error-container text-on-error-container' :
                          'bg-surface-container-high text-primary animate-pulse'
                        }`}>
                          {order.status === 'DELIVERED' ? 'COMPLETED' : 
                           order.status === 'CANCELLED' ? 'INCIDENT' : 'RUNNING'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Incident Handler Panel (4-cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Incident Recovery</h4>
          
          {orders.some(o => o.status === 'CANCELLED' || o.status === 'PAYMENT_PROCESSING') ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-error-container/40 border border-error/30 text-on-error-container">
                <div className="flex gap-2 items-start">
                  <span className="material-symbols-outlined text-error">warning</span>
                  <div>
                    <h5 className="text-xs font-bold">Process Blocked</h5>
                    <p className="text-[10px] text-on-error-container/90 mt-1">
                      Gateway timeout during payment routing setup. JMS event retry exhausted.
                    </p>
                  </div>
                </div>
              </div>

              {orders.filter(o => o.status === 'CANCELLED' || o.status === 'PAYMENT_PROCESSING').map(order => (
                <div key={order.id} className="border border-outline-variant rounded-xl p-4 bg-surface flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-primary">{order.id}</span>
                    <span className="text-[10px] font-semibold text-on-surface-variant">{order.customerName}</span>
                  </div>
                  
                  <button
                    onClick={() => handleRetry(order.id)}
                    disabled={retryingOrderId === order.id}
                    className="w-full py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary/95 transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                  >
                    {retryingOrderId === order.id ? (
                      <>
                        <span className="animate-spin border-2 border-white border-t-transparent w-3 h-3 rounded-full"></span>
                        Retrying...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-xs">replay</span>
                        Retry Camunda Step
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center border-2 border-dashed border-outline-variant/40 rounded-xl">
              <span className="material-symbols-outlined text-secondary text-2xl mb-1">check_circle</span>
              <p className="text-xs text-on-surface-variant italic">All processes healthy. No incident recovery required.</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}

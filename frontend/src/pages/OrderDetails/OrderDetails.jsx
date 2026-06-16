import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import StatusBadge from '../../components/ui/StatusBadge';
import { useOrderContext } from '../../context/OrderContext';

const WORKFLOW_STEPS = [
  { key: 'PLACED', label: 'Placed', icon: 'receipt' },
  { key: 'PAYMENT_PROCESSING', label: 'Payment', icon: 'credit_card' },
  { key: 'KITCHEN_PREPARATION', label: 'Kitchen', icon: 'soup_kitchen' },
  { key: 'OUT_FOR_DELIVERY', label: 'Delivery', icon: 'local_shipping' },
  { key: 'DELIVERED', label: 'Delivered', icon: 'check_circle' }
];

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, updateStatus } = useOrderContext();

  const [internalNote, setInternalNote] = useState('');
  const [notes, setNotes] = useState([]);

  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <MainLayout title="Order Not Found" showNewOrderButton={false}>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center">
          <span className="material-symbols-outlined text-4xl text-error mb-2">error</span>
          <p className="text-on-surface font-semibold">The requested order ID does not exist.</p>
          <button onClick={() => navigate('/')} className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-xs font-semibold">
            Back to Dashboard
          </button>
        </div>
      </MainLayout>
    );
  }

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!internalNote.trim()) return;
    setNotes(prev => [
      ...prev,
      {
        id: Date.now(),
        author: 'Staff Member',
        text: internalNote,
        time: 'Just now'
      }
    ]);
    setInternalNote('');
  };

  const getStepStatus = (stepKey) => {
    const statusFlow = ['PLACED', 'PAYMENT_PROCESSING', 'PAYMENT_SUCCESS', 'KITCHEN_PREPARATION', 'FOOD_READY', 'OUT_FOR_DELIVERY', 'DELIVERED'];
    const currentIdx = statusFlow.indexOf(order.status);
    const stepIdx = statusFlow.indexOf(stepKey);

    if (order.status === stepKey) return 'active';
    if (order.status === 'PAYMENT_SUCCESS' && stepKey === 'PAYMENT_PROCESSING') return 'completed';
    if (order.status === 'FOOD_READY' && stepKey === 'KITCHEN_PREPARATION') return 'completed';

    if (currentIdx > stepIdx) return 'completed';
    return 'pending';
  };

  return (
    <MainLayout title={`Order Details — ${order.id}`} showNewOrderButton={false}>
      {/* Header breadcrumb & actions */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-md">arrow_back</span>
          Back to Dashboard
        </button>
        <div className="flex gap-2">
          <button 
            onClick={() => window.print()}
            className="px-4 py-2 border border-outline-variant text-on-surface hover:bg-surface-container-low rounded-xl text-xs font-semibold flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">print</span>
            Print Invoice
          </button>
          
          {order.status !== 'DELIVERED' && order.status !== 'CANCELLED' && (
            <button
              onClick={() => updateStatus(order.id, 'CANCELLED')}
              className="px-4 py-2 border border-error/30 text-error hover:bg-error-container/20 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">cancel</span>
              Cancel Order
            </button>
          )}
        </div>
      </div>

      {/* Process Stepper */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm mb-8">
        <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-6">Order Processing Lifecycle</h4>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 relative">
          {WORKFLOW_STEPS.map((step, idx) => {
            const stepStatus = getStepStatus(step.key);
            return (
              <React.Fragment key={step.key}>
                {/* Step Node */}
                <div className="flex flex-col items-center z-10 flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    stepStatus === 'completed' ? 'bg-secondary-container border-secondary text-on-secondary-container' :
                    stepStatus === 'active' ? 'bg-primary border-primary text-white ring-4 ring-primary/20 scale-110' :
                    'bg-surface border-outline-variant text-on-surface-variant'
                  }`}>
                    <span className="material-symbols-outlined text-md">{step.icon}</span>
                  </div>
                  <span className={`text-[11px] font-bold mt-2 ${
                    stepStatus === 'active' ? 'text-primary' : 'text-on-surface-variant'
                  }`}>
                    {step.label}
                  </span>
                </div>

                {/* Connector Line */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden md:block h-[2px] flex-1 bg-outline-variant/60 relative -top-3">
                    <div className={`h-full bg-secondary transition-all duration-300 ${
                      getStepStatus(WORKFLOW_STEPS[idx+1].key) === 'completed' || getStepStatus(WORKFLOW_STEPS[idx+1].key) === 'active'
                        ? 'w-full' : 'w-0'
                    }`}></div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Grid Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left column (8-cols) */}
        <div className="lg:col-span-8 flex flex-col gap-gutter">
          {/* Order Details card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-md font-bold text-primary">Item Summary</h3>
              <StatusBadge status={order.status} />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                    <th className="pb-3">Item Description</th>
                    <th className="pb-3 text-center">Qty</th>
                    <th className="pb-3 text-right">Price</th>
                    <th className="pb-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40">
                  {order.items.map((item, idx) => (
                    <tr key={idx} className="text-xs">
                      <td className="py-3 font-semibold text-on-surface">{item.foodItemName}</td>
                      <td className="py-3 text-center font-bold text-on-surface-variant">{item.quantity}</td>
                      <td className="py-3 text-right text-on-surface-variant">₹{(item.unitPrice * 75).toFixed(0)}</td>
                      <td className="py-3 text-right font-bold text-on-surface">₹{(item.totalPrice * 75).toFixed(0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="h-px bg-outline-variant my-4"></div>

            {/* Price breakdown */}
            <div className="w-full md:w-64 ml-auto space-y-2 text-xs">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span>₹{(order.subtotal * 75).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>GST Tax (5%)</span>
                <span>₹{(order.tax * 75).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Delivery Fee</span>
                <span>₹{(order.deliveryFee * 75).toFixed(0)}</span>
              </div>
              <div className="h-px bg-outline-variant/60 my-2"></div>
              <div className="flex justify-between font-bold text-sm text-primary">
                <span>Grand Total</span>
                <span>₹{(order.totalAmount * 75).toFixed(0)}</span>
              </div>
            </div>

            {order.specialInstructions && (
              <div className="mt-6 p-4 rounded-xl bg-surface-container-low/50 border border-outline-variant">
                <span className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider block mb-1">
                  Special Instructions
                </span>
                <p className="text-xs italic text-on-surface-variant">"{order.specialInstructions}"</p>
              </div>
            )}
          </div>

          {/* Add Internal Notes */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-md font-bold text-primary mb-4">Internal Staff Notes</h3>
            <form onSubmit={handleAddNote} className="flex gap-2 mb-4">
              <input
                type="text"
                value={internalNote}
                onChange={e => setInternalNote(e.target.value)}
                placeholder="Add internal logs or updates..."
                className="flex-1 px-3 py-2 rounded-xl border border-outline-variant bg-surface text-xs focus:outline-none focus:border-primary"
              />
              <button type="submit" className="px-4 py-2 bg-primary text-white font-bold rounded-xl text-xs hover:bg-primary/95 transition-all">
                Add Note
              </button>
            </form>

            <div className="space-y-3">
              {notes.map(n => (
                <div key={n.id} className="p-3 bg-surface rounded-xl border border-outline-variant flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-primary block mb-0.5">{n.author}</span>
                    <p className="text-xs text-on-surface">{n.text}</p>
                  </div>
                  <span className="text-[10px] text-on-surface-variant whitespace-nowrap">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column (4-cols) */}
        <div className="lg:col-span-4 flex flex-col gap-gutter">
          {/* Customer Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-4">Customer Details</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary-container/10 border border-primary/10 flex items-center justify-center font-bold text-primary text-sm">
                {order.customerName.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface">{order.customerName}</p>
                <p className="text-[10px] text-on-surface-variant">{order.phoneNumber || 'No phone number'}</p>
              </div>
            </div>
            {order.deliveryAddress && (
              <div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                  Delivery Address
                </span>
                <p className="text-xs text-on-surface-variant">{order.deliveryAddress}</p>
              </div>
            )}
          </div>

          {/* Payment Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-4">Payment Information</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Method</span>
                <span className="font-bold text-on-surface">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Transaction ID</span>
                <span className="font-semibold text-on-surface-variant">{order.transactionId || 'Awaiting Payment'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Date Placed</span>
                <span className="text-on-surface-variant">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

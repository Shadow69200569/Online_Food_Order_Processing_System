import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import { useOrderContext } from '../../context/OrderContext';

export default function PaymentProcessing() {
  const { orders, updateStatus } = useOrderContext();

  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [showQRModal, setShowQRModal] = useState(false);
  const [paymentState, setPaymentState] = useState('IDLE'); // IDLE, PROCESSING, SUCCESS

  const order = orders.find(o => o.id === selectedOrderId) || orders[0];

  const handlePayNow = () => {
    if (paymentMethod === 'UPI') {
      setShowQRModal(true);
    } else {
      setPaymentState('PROCESSING');
      setTimeout(() => {
        setPaymentState('SUCCESS');
        updateStatus(order.id, 'PAYMENT_SUCCESS');
      }, 2000);
    }
  };

  const handleQRConfirm = () => {
    setShowQRModal(false);
    setPaymentState('PROCESSING');
    setTimeout(() => {
      setPaymentState('SUCCESS');
      updateStatus(order.id, 'PAYMENT_SUCCESS');
    }, 2000);
  };

  return (
    <MainLayout title="Payment Portal" showNewOrderButton={false} isPolling={false}>
      {/* UPI QR Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 w-full max-w-sm flex flex-col items-center gap-4 relative animate-scaleUp shadow-2xl">
            <h4 className="text-sm font-bold text-primary">UPI Payment Scan</h4>
            <p className="text-xs text-on-surface-variant text-center">Scan the QR code below via any UPI app to complete checkout</p>
            
            {/* Stylized QR Code placeholder */}
            <div className="w-48 h-48 bg-white border border-outline-variant/60 rounded-xl p-4 flex items-center justify-center relative overflow-hidden">
              {/* Outer boundary scanning laser line simulation */}
              <div className="absolute left-0 right-0 h-0.5 bg-primary animate-scan z-10"></div>
              {/* Mock QR image */}
              <div className="grid grid-cols-4 grid-rows-4 gap-1 w-full h-full opacity-90">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`${(i + 3) % 3 === 0 || i === 0 || i === 3 || i === 12 || i === 15 ? 'bg-primary' : 'bg-transparent'} rounded-sm`}
                  ></div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <span className="text-xs font-bold text-primary block">UPI ID: saffronspice@okaxis</span>
              <span className="text-md font-bold text-primary block mt-1">Amount: ₹{(order?.totalAmount * 75).toFixed(0)}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 w-full mt-2">
              <button
                onClick={() => setShowQRModal(false)}
                className="py-2.5 border border-outline-variant text-on-surface-variant font-bold rounded-xl text-xs hover:bg-surface-container-low transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleQRConfirm}
                className="py-2.5 bg-primary text-white font-bold rounded-xl text-xs hover:bg-primary/95 transition-all"
              >
                Confirm Paid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Payment View */}
      {paymentState === 'SUCCESS' ? (
        /* Success Screen */
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 max-w-md mx-auto text-center shadow-md flex flex-col items-center gap-4 animate-scaleUp">
          <div className="w-16 h-16 rounded-full bg-secondary-container/20 border border-secondary flex items-center justify-center text-secondary mb-2">
            <span className="material-symbols-outlined text-4xl animate-bounce">check_circle</span>
          </div>
          <h3 className="text-lg font-bold text-primary">Payment Successful!</h3>
          <p className="text-xs text-on-surface-variant">
            Transaction receipt processed. Order is now being dispatched to the kitchen queue.
          </p>

          <div className="w-full border border-outline-variant rounded-xl p-4 bg-surface text-left text-xs space-y-2 mt-2">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Transaction ID</span>
              <span className="font-bold text-on-surface">TXN-{Math.floor(10000000 + Math.random() * 90000000)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Amount Paid</span>
              <span className="font-bold text-primary">₹{(order.totalAmount * 75).toFixed(0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Payment Method</span>
              <span className="font-bold text-on-surface">{paymentMethod}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 w-full mt-4">
            <button
              onClick={() => navigate('/')}
              className="py-2.5 border border-outline-variant text-on-surface-variant font-bold rounded-xl text-xs hover:bg-surface-container-low transition-all"
            >
              Dashboard
            </button>
            <button
              onClick={() => setPaymentState('IDLE')}
              className="py-2.5 bg-primary text-white font-bold rounded-xl text-xs hover:bg-primary/95 transition-all"
            >
              New Payment
            </button>
          </div>
        </div>
      ) : (
        /* Checkout View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Order selection and pricing summary (8-cols) */}
          <div className="lg:col-span-8 flex flex-col gap-gutter">
            {/* Select Ticket Card */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <h3 className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-4">Select Order for Checkout</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Select Ticket</label>
                  <select
                    value={selectedOrderId}
                    onChange={e => setSelectedOrderId(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-outline-variant bg-surface text-xs focus:outline-none focus:border-primary cursor-pointer"
                  >
                    {orders.map(o => (
                      <option key={o.id} value={o.id}>
                        {o.id} — {o.customerName} (₹{(o.totalAmount * 75).toFixed(0)})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Order Items Review */}
            {order && (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-4">Review Bill Breakdown</h3>
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-primary">{item.quantity}x </span>
                        <span className="text-on-surface">{item.foodItemName}</span>
                      </div>
                      <span className="font-semibold text-on-surface">₹{(item.totalPrice * 75).toFixed(0)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Payment Method panel (4-cols) */}
          {order && (
            <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-6">
              <div>
                <h3 className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-4">Payment Method</h3>
                <div className="space-y-3">
                  {['UPI', 'CARD', 'CASH'].map(method => (
                    <label
                      key={method}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer hover:bg-surface-container-low transition-all ${
                        paymentMethod === method 
                          ? 'border-primary bg-primary/5' 
                          : 'border-outline-variant'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-md text-primary">
                          {method === 'UPI' ? 'qr_code_2' : method === 'CARD' ? 'credit_card' : 'payments'}
                        </span>
                        <span className="text-xs font-bold text-on-surface">{method === 'UPI' ? 'UPI Transfer / QR Code' : method === 'CARD' ? 'Credit/Debit Card' : 'Cash on Delivery'}</span>
                      </div>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="text-primary focus:ring-primary border-outline-variant cursor-pointer"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="h-px bg-outline-variant"></div>

              {/* Amount summary */}
              <div className="space-y-2 text-xs">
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
                <div className="h-px bg-outline-variant/60 my-1"></div>
                <div className="flex justify-between font-bold text-sm text-primary">
                  <span>Total Bill Amount</span>
                  <span>₹{(order.totalAmount * 75).toFixed(0)}</span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                onClick={handlePayNow}
                disabled={paymentState === 'PROCESSING'}
                className="w-full py-3 bg-primary text-white font-bold rounded-xl text-xs hover:bg-primary/95 transition-all shadow-md flex items-center justify-center gap-2"
              >
                {paymentState === 'PROCESSING' ? (
                  <>
                    <span className="animate-spin border-2 border-white border-t-transparent w-4 h-4 rounded-full"></span>
                    Processing gateway...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">lock</span>
                    Pay ₹{(order.totalAmount * 75).toFixed(0)}
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}
    </MainLayout>
  );
}

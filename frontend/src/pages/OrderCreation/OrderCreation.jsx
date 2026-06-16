import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import { useOrderContext } from '../../context/OrderContext';
import * as api from '../../services/api';

const MENU_ITEMS = [
  { id: '1', name: 'Butter Chicken', price: 15.00, category: 'Mains', description: 'Rich creamy tomato gravy with grilled tandoori chicken.', icon: 'restaurant', image: '/images/butter_chicken.png' },
  { id: '2', name: 'Biryani Feast Tray', price: 80.00, category: 'Mains', description: 'Classic spiced basmati rice with chicken and saffron.', icon: 'dining', image: '/images/biryani_feast.png' },
  { id: '3', name: 'Paneer Tikka', price: 12.00, category: 'Starters', description: 'Marinated cottage cheese grilled in tandoor oven.', icon: 'local_pizza', image: '/images/paneer_tikka.png' },
  { id: '4', name: 'Dal Makhani', price: 20.00, category: 'Mains', description: 'Slow cooked black lentils with cream and butter.', icon: 'soup_kitchen', image: '/images/dal_makhani.png' },
  { id: '5', name: 'Naan Bread', price: 2.00, category: 'Breads', description: 'Freshly baked soft flatbread from tandoor.', icon: 'bakery_dining', image: '/images/naan_bread.png' },
  { id: '6', name: 'Gulab Jamun', price: 3.00, category: 'Desserts', description: 'Sweet milk dumplings dipped in sugar syrup.', icon: 'icecream', image: '/images/gulab_jamun.png' },
  { id: '7', name: 'Payment Failure Tester', price: 1.00, category: 'Testing', description: 'Adding this item simulates a declined credit card payment.', icon: 'error', image: '/images/paneer_tikka.png' }
];

const COUNTDOWN_SECONDS = 8;

/* ─── UPI Payment Modal ─────────────────────────────────────────────── */
function UpiPaymentModal({ orderId, amount, onComplete, onError }) {
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_SECONDS);
  const [phase, setPhase] = useState('scanning'); // scanning | processing | success | error
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setPhase('processing');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  // When countdown hits 0, confirm payment
  useEffect(() => {
    if (phase !== 'processing') return;

    const confirmPayment = async () => {
      try {
        await api.confirmUpiPayment(orderId);
        setPhase('success');
        setTimeout(() => {
          onComplete();
        }, 1800);
      } catch (err) {
        console.error('UPI payment confirmation failed:', err);
        setPhase('error');
        setTimeout(() => {
          onError?.();
        }, 2500);
      }
    };

    confirmPayment();
  }, [phase, orderId, onComplete, onError]);

  // Countdown ring calculations
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / COUNTDOWN_SECONDS;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md mx-4 animate-[slideUp_0.4s_ease-out]">
        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/30">
          
          {/* Header Gradient */}
          <div className="bg-gradient-to-br from-[#5f2ea5] via-[#7c3aed] to-[#a855f7] p-6 pb-4 text-center relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-xl" />
            
            <div className="relative">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="material-symbols-outlined text-white/90 text-[20px]">verified</span>
                <span className="text-white/80 text-xs font-semibold uppercase tracking-widest">Secure UPI Payment</span>
              </div>
              <div className="text-white text-3xl font-black mt-2">
                ₹{(amount * 75).toFixed(0)}
              </div>
              <div className="text-white/60 text-xs mt-1">Order {orderId}</div>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="p-6 flex flex-col items-center">
            {phase === 'success' ? (
              /* ─── Success State ─── */
              <div className="flex flex-col items-center py-8 animate-[fadeIn_0.5s_ease-out]">
                <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-4 animate-[scaleIn_0.4s_ease-out]">
                  <span className="material-symbols-outlined text-green-500 text-[56px]">check_circle</span>
                </div>
                <h3 className="text-xl font-bold text-green-600">Payment Successful!</h3>
                <p className="text-sm text-on-surface-variant mt-1">Redirecting to dashboard...</p>
              </div>
            ) : phase === 'error' ? (
              /* ─── Error State ─── */
              <div className="flex flex-col items-center py-8 animate-[fadeIn_0.5s_ease-out]">
                <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-red-500 text-[56px]">error</span>
                </div>
                <h3 className="text-xl font-bold text-red-600">Payment Failed</h3>
                <p className="text-sm text-on-surface-variant mt-1">Please try again later.</p>
              </div>
            ) : (
              /* ─── QR + Countdown State ─── */
              <>
                {/* QR Code Image */}
                <div className="relative mb-5">
                  <div className={`w-52 h-52 rounded-2xl overflow-hidden border-2 border-outline-variant/30 shadow-lg transition-all duration-300 ${
                    phase === 'processing' ? 'opacity-40 scale-95 blur-[1px]' : ''
                  }`}>
                    <img 
                      src="/images/upi_qr_code.png" 
                      alt="UPI QR Code" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Processing overlay on QR */}
                  {phase === 'processing' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </div>

                {/* Countdown Ring */}
                <div className="relative w-28 h-28 mb-4">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    {/* Background ring */}
                    <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor" 
                      className="text-outline-variant/20" strokeWidth="6" />
                    {/* Progress ring */}
                    <circle cx="60" cy="60" r={radius} fill="none" 
                      stroke="url(#countdown-gradient)" strokeWidth="6" strokeLinecap="round"
                      strokeDasharray={circumference} strokeDashoffset={dashOffset}
                      className="transition-[stroke-dashoffset] duration-1000 ease-linear" />
                    <defs>
                      <linearGradient id="countdown-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#7c3aed" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {/* Timer text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-on-surface">{timeLeft}</span>
                    <span className="text-[10px] text-on-surface-variant font-medium uppercase tracking-wider">seconds</span>
                  </div>
                </div>

                {/* Status Text */}
                <div className="flex items-center gap-2 text-sm font-semibold text-on-surface-variant">
                  {phase === 'processing' ? (
                    <>
                      <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                      Verifying payment...
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      Waiting for payment...
                    </>
                  )}
                </div>

                {/* Instructions */}
                <div className="mt-5 bg-surface-container-low rounded-xl p-3 w-full">
                  <div className="flex items-start gap-3 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">info</span>
                    <div className="space-y-1">
                      <p className="font-semibold text-on-surface">How to pay:</p>
                      <p>1. Open any UPI app (GPay, PhonePe, Paytm)</p>
                      <p>2. Scan the QR code above</p>
                      <p>3. Confirm the payment amount</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Bottom branding */}
          <div className="px-6 py-3 bg-surface-container-low border-t border-outline-variant/20 flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-on-surface-variant text-[16px]">lock</span>
            <span className="text-[10px] text-on-surface-variant font-medium uppercase tracking-widest">Secured by UPI • 256-bit encryption</span>
          </div>
        </div>
      </div>

      {/* Inline animation keyframes */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.3); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/* ─── Order Creation Page ────────────────────────────────────────────── */
export default function OrderCreation() {
  const navigate = useNavigate();
  const { addOrder } = useOrderContext();

  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [priority, setPriority] = useState('NORMAL');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const [cart, setCart] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // UPI Modal state
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [upiOrderId, setUpiOrderId] = useState(null);
  const [upiAmount, setUpiAmount] = useState(0);

  const handleQuantityChange = (itemId, change) => {
    setCart(prev => {
      const currentQty = prev[itemId] || 0;
      const newQty = Math.max(0, currentQty + change);
      if (newQty === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: newQty };
    });
  };

  const getCartItems = () => {
    return Object.entries(cart).map(([itemId, qty]) => {
      const item = MENU_ITEMS.find(m => m.id === itemId);
      return {
        ...item,
        quantity: qty,
        totalPrice: item.price * qty
      };
    });
  };

  const calculateSubtotal = () => {
    return getCartItems().reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.05; // 5% GST
  const deliveryFee = subtotal > 0 ? 5.00 : 0.00;
  const grandTotal = subtotal + tax + deliveryFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setToast({ type: 'error', message: 'Customer name is required' });
      return;
    }
    const cartItems = getCartItems();
    if (cartItems.length === 0) {
      setToast({ type: 'error', message: 'Please add at least one item to cart' });
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        customerName,
        phoneNumber,
        deliveryAddress,
        specialInstructions,
        priority,
        paymentMethod,
        subtotal,
        tax,
        deliveryFee,
        totalAmount: grandTotal,
        items: cartItems.map(c => ({
          foodItemName: c.name,
          unitPrice: c.price,
          quantity: c.quantity
        }))
      };

      const newOrder = await addOrder(orderData);

      if (paymentMethod === 'UPI') {
        // Show UPI QR code modal instead of navigating
        setUpiOrderId(newOrder.id);
        setUpiAmount(grandTotal);
        setShowUpiModal(true);
        setLoading(false);
      } else {
        // CARD / CASH — navigate directly
        setToast({ type: 'success', message: 'Order Placed Successfully!' });
        setTimeout(() => {
          navigate('/orders');
        }, 1500);
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to create order' });
      setLoading(false);
    }
  };

  const handleUpiComplete = () => {
    setShowUpiModal(false);
    setToast({ type: 'success', message: 'UPI Payment Confirmed! Order is being processed.' });
    setTimeout(() => {
      navigate('/orders');
    }, 1200);
  };

  const handleUpiError = () => {
    setShowUpiModal(false);
    setToast({ type: 'error', message: 'UPI Payment failed. Your order is still placed.' });
    setTimeout(() => {
      navigate('/orders');
    }, 2000);
  };

  return (
    <MainLayout title="Create Order" showNewOrderButton={false}>
      {toast && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-xl shadow-lg border text-sm flex items-center gap-2 transition-all ${
          toast.type === 'success' 
            ? 'bg-secondary-container text-on-secondary-container border-secondary/20' 
            : 'bg-error-container text-on-error-container border-error/20'
        }`}>
          <span className="material-symbols-outlined">
            {toast.type === 'success' ? 'check_circle' : 'error'}
          </span>
          {toast.message}
          <button className="ml-auto" onClick={() => setToast(null)}>
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}

      {/* UPI Payment Modal */}
      {showUpiModal && (
        <UpiPaymentModal
          orderId={upiOrderId}
          amount={upiAmount}
          onComplete={handleUpiComplete}
          onError={handleUpiError}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Form Panel */}
        <div className="lg:col-span-8 flex flex-col gap-gutter">
          {/* Customer Details Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined">person</span>
              Customer Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Customer Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  placeholder="e.g. Jonathan Sterling"
                  className="px-3 py-2 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Phone Number</label>
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={e => setPhoneNumber(e.target.value)}
                  placeholder="e.g. +91 9876543210"
                  className="px-3 py-2 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-semibold text-on-surface-variant">Delivery Address</label>
                <textarea
                  value={deliveryAddress}
                  onChange={e => setDeliveryAddress(e.target.value)}
                  placeholder="e.g. 4517 Washington Ave, Manchester, KY"
                  rows={2}
                  className="px-3 py-2 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Menu Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined">restaurant_menu</span>
              Menu Items
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MENU_ITEMS.map(item => {
                const qty = cart[item.id] || 0;
                return (
                  <div key={item.id} className="border border-outline-variant rounded-xl p-4 flex gap-4 bg-surface hover:shadow-md transition-all items-center">
                    <div className="w-16 h-16 rounded-xl border border-outline-variant overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-baseline">
                          <span className="text-sm font-bold text-on-surface">{item.name}</span>
                          <span className="text-xs font-bold text-primary">₹{(item.price * 75).toFixed(0)}</span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">{item.description}</p>
                      </div>
                      
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider bg-surface-container-high px-2 py-0.5 rounded">
                          {item.category}
                        </span>

                        <div className="flex items-center gap-2 bg-surface-container-low rounded-lg p-1 border border-outline-variant">
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="w-6 h-6 rounded bg-surface hover:bg-surface-container-high text-xs font-bold flex items-center justify-center"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{qty}</span>
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="w-6 h-6 rounded bg-surface hover:bg-surface-container-high text-xs font-bold flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Special Instructions & Options */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined">notes</span>
              Instructions & Preferences
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Special Instructions</label>
                <textarea
                  value={specialInstructions}
                  onChange={e => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. No onions, extra gravy, leave at doorstep."
                  rows={3}
                  className="px-3 py-2 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Order Priority</label>
                  <div className="flex gap-2">
                    {['NORMAL', 'EXPRESS'].map(p => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`flex-1 py-2 rounded-xl border text-xs font-bold transition-all ${
                          priority === p 
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-surface text-on-surface-variant border-outline-variant hover:bg-surface-container-low'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">Payment Method</label>
                  <div className="flex gap-2">
                    {['UPI', 'CARD', 'CASH'].map(m => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPaymentMethod(m)}
                        className={`flex-1 py-2 rounded-xl border text-xs font-bold transition-all ${
                          paymentMethod === m 
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-surface text-on-surface-variant border-outline-variant hover:bg-surface-container-low'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Cart Summary Panel */}
        <div className="lg:col-span-4 sticky top-24">
          <div className="bg-primary-container text-white rounded-xl p-6 shadow-md relative overflow-hidden">
            {/* Background blur circle */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-white/10 rounded-full blur-xl"></div>
            
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined">shopping_bag</span>
              Order Summary
            </h3>
            
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-6 border-b border-white/10 pb-4">
              {getCartItems().length === 0 ? (
                <p className="text-xs text-white/70 italic py-4">No items added to cart yet.</p>
              ) : (
                getCartItems().map(item => (
                  <div key={item.id} className="flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold">{item.quantity}x </span>
                      <span>{item.name}</span>
                    </div>
                    <span className="font-semibold">₹{(item.totalPrice * 75).toFixed(0)}</span>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-2 text-xs mb-6">
              <div className="flex justify-between">
                <span className="text-white/70">Subtotal</span>
                <span>₹{(subtotal * 75).toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">GST (5%)</span>
                <span>₹{(tax * 75).toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Delivery Fee</span>
                <span>₹{(deliveryFee * 75).toFixed(0)}</span>
              </div>
              <div className="h-px bg-white/15 my-2"></div>
              <div className="flex justify-between text-sm font-bold">
                <span>Total Amount</span>
                <span className="text-base">₹{(grandTotal * 75).toFixed(0)}</span>
              </div>
            </div>

            {/* Payment method indicator */}
            {paymentMethod === 'UPI' && (
              <div className="flex items-center gap-2 mb-4 bg-white/10 rounded-xl px-3 py-2 text-xs">
                <span className="material-symbols-outlined text-[16px]">qr_code_2</span>
                <span className="font-semibold">UPI QR Code will appear after placing order</span>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading || subtotal === 0}
              className="w-full py-3 bg-white text-primary rounded-xl text-xs font-bold hover:bg-white/95 transition-all shadow-md active:scale-95 duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="animate-spin border-2 border-primary border-t-transparent w-4 h-4 rounded-full"></span>
                  Processing...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">
                    {paymentMethod === 'UPI' ? 'qr_code_2' : 'lock'}
                  </span>
                  {paymentMethod === 'UPI' ? 'Place Order & Pay via UPI' : 'Place Order'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

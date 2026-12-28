import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Shield, Lock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

declare global {
  interface ImportMeta {
    env: {
      VITE_FREDA_PAY_API_KEY?: string;
      VITE_FREDA_PAY_MERCHANT_ID?: string;
      VITE_FREDA_PAY_SANDBOX?: string;
      VITE_FREDA_PAY_WEBHOOK_URL?: string;
    };
  }
}

interface OrderItem {
  service_id: string;
  name: string;
  quantity: number;
  price: number;
  currency: string;
}

export default function CheckoutFredaPayPage() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'moncash' | 'natcash' | 'card'>('moncash');
  const [processing, setProcessing] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState('');

  // Freda Pay Configuration
  const FREDA_PAY_CONFIG = {
    apiKey: import.meta.env.VITE_FREDA_PAY_API_KEY || '',
    merchantId: import.meta.env.VITE_FREDA_PAY_MERCHANT_ID || '',
    sandbox: import.meta.env.VITE_FREDA_PAY_SANDBOX !== 'false',
    webhookUrl: import.meta.env.VITE_FREDA_PAY_WEBHOOK_URL || '',
  };

  // Demo data - in production, get from CartContext
  const demoItems = [
    { service: { id: '1', name: { en: 'Business Website' }, price: 350, currency: 'USD' }, quantity: 1 }
  ];
  const demoTotal = 350;
  const demoUser = { id: '1', name: 'John Doe', email: 'john@example.com' };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setProcessing(true);

    if (!FREDA_PAY_CONFIG.apiKey) {
      setError('Freda Pay API key not configured. Please add VITE_FREDA_PAY_API_KEY to your .env file.');
      setProcessing(false);
      return;
    }

    try {
      // Step 1: Create order in your backend
      const orderData = {
        customer_id: demoUser.id,
        customer_email: demoUser.email,
        items: demoItems.map((item): OrderItem => ({
          service_id: item.service.id,
          name: item.service.name.en,
          quantity: item.quantity,
          price: item.service.price,
          currency: item.service.currency,
        })),
        total_amount: demoTotal,
        currency: 'USD',
        payment_method: paymentMethod,
        metadata: {
          source: 'kwasans_dijital',
          language: 'en',
        }
      };

      // Step 2: Call your backend to create payment
      const response = await fetch('/api/payments/create-freda-pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment');
      }

      const paymentData = await response.json();
      
      // Step 3: Redirect to Freda Pay checkout
      if (paymentData.checkout_url) {
        setOrderId(paymentData.order_id);
        window.location.href = paymentData.checkout_url;
      } else {
        throw new Error('No checkout URL received');
      }

    } catch (err) {
      console.error('Payment error:', err);
      setError('Payment failed. Please try again or contact support.');
      setProcessing(false);
    }
  };

  if (complete) {
    return (
      <main className="pt-24 min-h-screen flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">Payment Successful!</h1>
          <p className="text-white/50 mb-2">Order ID: {orderId}</p>
          <p className="text-white/50 mb-8">Your payment has been processed successfully. You will receive a confirmation email shortly.</p>
          <div className="space-y-3">
            <button onClick={() => navigate('/dashboard')} className="btn-primary w-full">View My Orders</button>
            <button onClick={() => navigate('/shop')} className="btn-ghost w-full">Continue Shopping</button>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="pt-24 min-h-screen">
      <div className="container-premium section-padding">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-white mb-8">
          Checkout — Freda Pay
        </motion.h1>

        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
            <AlertCircle size={20} className="text-red-400 shrink-0 mt-0.5" />
            <p className="text-red-400 text-sm">{error}</p>
          </motion.div>
        )}

        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Info */}
            <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white">Contact Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" required placeholder="First Name" className="input-premium" />
                <input type="text" required placeholder="Last Name" className="input-premium" />
              </div>
              <input type="email" required placeholder="Email Address" className="input-premium" />
              <input type="tel" required placeholder="Phone Number (for MonCash/NatCash)" className="input-premium" />
            </div>

            {/* Payment Method */}
            <div className="p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <CreditCard size={20} className="text-gold-400" /> Payment Method
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button type="button" onClick={() => setPaymentMethod('moncash')}
                  className={`p-4 rounded-xl border text-center transition-all ${paymentMethod === 'moncash' ? 'bg-gold-500/10 border-gold-500/50 text-gold-400' : 'bg-luxury-dark border-white/10 text-white/60 hover:border-white/20'}`}>
                  <Smartphone size={24} className="mx-auto mb-2" />
                  <span className="text-sm font-medium">MonCash</span>
                </button>
                
                <button type="button" onClick={() => setPaymentMethod('natcash')}
                  className={`p-4 rounded-xl border text-center transition-all ${paymentMethod === 'natcash' ? 'bg-gold-500/10 border-gold-500/50 text-gold-400' : 'bg-luxury-dark border-white/10 text-white/60 hover:border-white/20'}`}>
                  <Smartphone size={24} className="mx-auto mb-2" />
                  <span className="text-sm font-medium">NatCash</span>
                </button>
                
                <button type="button" onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-xl border text-center transition-all ${paymentMethod === 'card' ? 'bg-gold-500/10 border-gold-500/50 text-gold-400' : 'bg-luxury-dark border-white/10 text-white/60 hover:border-white/20'}`}>
                  <CreditCard size={24} className="mx-auto mb-2" />
                  <span className="text-sm font-medium">Card</span>
                </button>
              </div>

              {/* Payment Info */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 pt-4">
                  <input type="text" placeholder="Card Number" className="input-premium" maxLength={19} />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="MM/YY" className="input-premium" maxLength={5} />
                    <input type="text" placeholder="CVV" className="input-premium" maxLength={4} />
                  </div>
                  <input type="text" placeholder="Cardholder Name" className="input-premium" />
                </div>
              )}

              {(paymentMethod === 'moncash' || paymentMethod === 'natcash') && (
                <div className="pt-4">
                  <p className="text-sm text-white/50 mb-2">
                    You will be redirected to {paymentMethod === 'moncash' ? 'MonCash' : 'NatCash'} to complete your payment.
                  </p>
                  <input type="tel" placeholder={`${paymentMethod === 'moncash' ? 'MonCash' : 'NatCash'} Phone Number`} className="input-premium" />
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-white/40 pt-2">
                <Lock size={12} /> Secured by Freda Pay — Your payment information is encrypted
              </div>
            </div>

            {/* Security Notice */}
            <div className="p-4 bg-luxury-dark/50 rounded-xl border border-white/5">
              <div className="flex items-start gap-3">
                <Shield size={20} className="text-gold-400 shrink-0 mt-0.5" />
                <div className="text-sm text-white/60">
                  <p className="font-medium text-white mb-1">Secure Payment</p>
                  <p>Your payment is processed securely through Freda Pay. We never store your card details or sensitive information.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-6 bg-luxury-gray rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-lg font-semibold text-white">Order Summary</h3>
              
              <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-hide">
                {demoItems.map(item => (
                  <div key={item.service.id} className="flex justify-between text-sm">
                    <span className="text-white/60 truncate mr-2">
                      {item.service.name.en} × {item.quantity}
                    </span>
                    <span className="text-white shrink-0">${(item.service.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-3 space-y-2">
                <div className="flex justify-between text-sm text-white/60">
                  <span>Subtotal</span>
                  <span>${demoTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-white/60">
                  <span>Processing Fee</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-white/10">
                  <span className="text-white">Total</span>
                  <span className="text-gold-400">${demoTotal.toFixed(2)}</span>
                </div>
              </div>

              <button type="submit" disabled={processing} 
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
                {processing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Shield size={18} />
                    Pay with Freda Pay
                  </>
                )}
              </button>

              <p className="text-xs text-white/40 text-center">
                By completing this purchase, you agree to our Terms of Service
              </p>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

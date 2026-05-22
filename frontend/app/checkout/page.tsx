'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, MapPin, Clock, Star } from 'lucide-react';
import useCartStore from '@/lib/store/cartStore';
import useLocation from '@/hooks/useLocation';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());
  const { location, loading: locationLoading } = useLocation();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const tax = Math.round(total * 0.05);
  const delivery = 40;
  const finalAmount = total + tax + delivery;

  const handleCheckout = async () => {
    if (!deliveryAddress) {
      toast.error('Please enter delivery address');
      return;
    }

    setIsProcessing(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          items,
          deliveryAddress: {
            address: deliveryAddress,
            lat: location?.lat || 0,
            lng: location?.lng || 0,
          },
          paymentMethod,
        }),
      });

      if (!response.ok) throw new Error('Checkout failed');

      const data = await response.json();
      toast.success('Order placed successfully!');
      // Redirect to order tracking
    } catch (error) {
      toast.error('Checkout failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-dark pt-24 pb-20 px-4"
    >
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold gradient-text mb-8">Checkout</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glassmorphism p-6 rounded-2xl h-fit"
          >
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.quantity}x {item.name}
                  </span>
                  <span className="text-primary">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-600 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  <MapPin size={16} /> Delivery
                </span>
                <span>₹{delivery}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-primary pt-2 border-t border-gray-600 mt-2">
                <span>Total</span>
                <span>₹{finalAmount}</span>
              </div>
            </div>
          </motion.div>

          {/* Delivery & Payment */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Delivery Address */}
            <div className="glassmorphism p-6 rounded-2xl">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <MapPin size={20} /> Delivery Address
              </h3>
              {locationLoading ? (
                <p className="text-gray-400">Getting your location...</p>
              ) : (
                <textarea
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter your full delivery address"
                  className="w-full px-4 py-3 rounded-lg bg-dark-secondary border border-gray-600 focus:border-primary outline-none text-white resize-none h-24"
                />
              )}
            </div>

            {/* Payment Method */}
            <div className="glassmorphism p-6 rounded-2xl">
              <h3 className="text-lg font-bold mb-4">Payment Method</h3>
              <div className="space-y-3">
                {['upi', 'card', 'wallet'].map((method) => (
                  <label key={method} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="capitalize font-semibold">{method}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Checkout Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCheckout}
              disabled={isProcessing}
              className="btn-premium w-full flex items-center justify-center gap-2"
            >
              {isProcessing ? 'Processing...' : `Pay ₹${finalAmount}`}
              <ChevronRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default CheckoutPage;

'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';

const FloatingCart = () => {
  const [itemCount] = useState(0);

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 md:bottom-8 right-8 w-16 h-16 rounded-full gold-glow bg-primary text-dark flex items-center justify-center shadow-2xl z-30"
    >
      <div className="relative">
        <ShoppingCart size={28} />
        {itemCount > 0 && (
          <span className="absolute -top-3 -right-3 bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
            {itemCount}
          </span>
        )}
      </div>
    </motion.button>
  );
};

export default FloatingCart;

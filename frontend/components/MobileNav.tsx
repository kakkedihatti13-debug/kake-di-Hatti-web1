'use client';

import { motion } from 'framer-motion';
import { Home, Search, ShoppingCart, User, Menu } from 'lucide-react';

const MobileNav = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-40 glassmorphism-dark md:hidden"
    >
      <div className="flex justify-around items-center h-20 max-w-md mx-auto px-2">
        <a href="/" className="flex flex-col items-center gap-1 p-2 text-primary">
          <Home size={24} />
          <span className="text-xs">Home</span>
        </a>
        <a href="/search" className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-primary">
          <Search size={24} />
          <span className="text-xs">Search</span>
        </a>
        <a href="/cart" className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-primary relative">
          <ShoppingCart size={24} />
          <span className="text-xs">Cart</span>
          <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">0</span>
        </a>
        <a href="/profile" className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-primary">
          <User size={24} />
          <span className="text-xs">Profile</span>
        </a>
        <a href="#menu" className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-primary">
          <Menu size={24} />
          <span className="text-xs">More</span>
        </a>
      </div>
    </motion.div>
  );
};

export default MobileNav;

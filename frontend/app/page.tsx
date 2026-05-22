'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '@/components/sections/HeroSection';
import FeaturedFoods from '@/components/sections/FeaturedFoods';
import ThaliBuilder from '@/components/sections/ThaliBuilder';
import LoyaltySection from '@/components/sections/LoyaltySection';
import Navigation from '@/components/Navigation';
import MobileNav from '@/components/MobileNav';
import FloatingCart from '@/components/FloatingCart';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="w-full overflow-hidden bg-dark">
      <Navigation />
      <div className="hidden md:block">
        <MobileNav />
      </div>
      
      <HeroSection />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <FeaturedFoods />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <ThaliBuilder />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <LoyaltySection />
      </motion.div>

      <FloatingCart />
    </main>
  );
}

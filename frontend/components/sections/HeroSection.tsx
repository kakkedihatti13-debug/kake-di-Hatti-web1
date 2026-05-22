'use client';

import { motion } from 'framer-motion';
import { Utensils } from 'lucide-react';

const HeroSection = () => {
  const slogans = [
    'Taste That Rules Punjab.',
    'Luxury Delivered Hot.',
    'Every Bite Feels Royal.',
    "India's Most Premium Thali Experience.",
  ];

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background video simulation with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-secondary to-dark -z-10" />

      {/* Animated particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary rounded-full opacity-30"
          animate={{
            x: [Math.random() * 400 - 200, Math.random() * 400 - 200],
            y: [Math.random() * 400 - 200, Math.random() * 400 - 200],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="text-7xl"
            >
              🔥
            </motion.div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
            KAKKE DI HATTI
          </h1>

          <motion.p
            key={slogans[Math.floor(Math.random() * slogans.length)]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="text-2xl md:text-4xl text-gray-300 mb-8 h-20"
          >
            {slogans[Math.floor(Math.random() * slogans.length)]}
          </motion.p>

          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Experience India's most advanced Punjabi food-tech ecosystem with AI recommendations, 3D thali builder, and luxury rewards that make you hungry again and again.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col md:flex-row gap-6 justify-center"
        >
          <button className="btn-premium flex items-center justify-center gap-2">
            <Utensils size={20} />
            Order Now
          </button>
          <button className="px-8 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-dark smooth-transition">
            Explore Menu
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-primary text-3xl">↓</div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

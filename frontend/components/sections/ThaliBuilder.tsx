'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const ThaliBuilder = () => {
  const categories = [
    { name: 'Rotis', items: ['Butter Naan', 'Garlic Naan', 'Roti', 'Paratha'] },
    { name: 'Rice', items: ['Biryani', 'Fried Rice', 'Plain Rice', 'Jeera Rice'] },
    { name: 'Paneer', items: ['Butter Paneer', 'Shahi Paneer', 'Tandoori Paneer'] },
    { name: 'Dal', items: ['Dal Makhani', 'Dal Tadka', 'Dal Fry'] },
  ];

  return (
    <section id="thali" className="py-20 px-4 bg-dark-secondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">Build Your Royal Thali</h2>
          <p className="text-gray-400">Customize your perfect meal in real-time with AI nutrition tracking</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Thali Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ rotateY: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="relative w-64 h-64 rounded-full border-4 border-primary glassmorphism flex items-center justify-center"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🍽️</div>
                <p className="text-gray-400">Build Your Thali</p>
                <p className="text-primary font-bold mt-2">₹0</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Categories */}
          <div className="space-y-6">
            {categories.map((category, idx) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold text-primary mb-3">{category.name}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {category.items.map((item) => (
                    <motion.button
                      key={item}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="glassmorphism p-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors"
                    >
                      <Plus size={16} />
                      {item}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThaliBuilder;

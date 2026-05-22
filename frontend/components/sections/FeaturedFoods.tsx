'use client';

import { motion } from 'framer-motion';
import { Star, Heart } from 'lucide-react';

const FeaturedFoods = () => {
  const foods = [
    { id: 1, name: 'Butter Chicken Royal', price: 450, rating: 4.9, image: '🍗' },
    { id: 2, name: 'Garlic Naan Heaven', price: 120, rating: 4.8, image: '🍞' },
    { id: 3, name: 'Tandoori Paneer', price: 380, rating: 4.7, image: '🧀' },
    { id: 4, name: 'Biryani Excellence', price: 350, rating: 4.9, image: '🍚' },
  ];

  return (
    <section id="menu" className="py-20 px-4 bg-dark">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-center mb-4 gradient-text"
        >
          Most Loved Dishes
        </motion.h2>
        <p className="text-center text-gray-400 mb-16">Handpicked by our AI chef to satisfy your cravings</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {foods.map((food, index) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glassmorphism p-6 rounded-2xl cursor-pointer group"
            >
              <div className="relative mb-4">
                <div className="text-8xl flex justify-center mb-4">{food.image}</div>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-2 right-2 p-2 bg-primary text-dark rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart size={20} fill="currentColor" />
                </motion.button>
              </div>
              <h3 className="text-xl font-bold mb-2">{food.name}</h3>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-primary">₹{food.price}</span>
                <div className="flex items-center gap-1">
                  <Star size={16} fill="#FFD700" className="text-primary" />
                  <span className="text-sm text-gray-300">{food.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedFoods;

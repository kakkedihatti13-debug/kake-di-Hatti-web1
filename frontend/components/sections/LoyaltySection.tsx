'use client';

import { motion } from 'framer-motion';
import { Gift, TrendingUp, Star } from 'lucide-react';

const LoyaltySection = () => {
  const tiers = [
    { name: 'Silver', icon: '🥈', benefit: '5% Rewards', color: 'from-gray-400' },
    { name: 'Gold', icon: '🥇', benefit: '10% Rewards', color: 'from-yellow-400' },
    { name: 'Platinum', icon: '💎', benefit: '15% Rewards', color: 'from-blue-400' },
    { name: 'Maharaja Elite', icon: '👑', benefit: '20% Rewards + VIP', color: 'from-purple-400' },
  ];

  return (
    <section id="loyalty" className="py-20 px-4 bg-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">Kakke Coins Loyalty</h2>
          <p className="text-gray-400">Earn rewards on every order and unlock exclusive benefits</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`glassmorphism p-8 rounded-2xl text-center bg-gradient-to-br ${tier.color}/10`}
            >
              <div className="text-6xl mb-4">{tier.icon}</div>
              <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
              <p className="text-primary font-semibold mb-4">{tier.benefit}</p>
              <button className="w-full py-2 px-4 border border-primary text-primary rounded-lg hover:bg-primary/20 transition-colors">
                Learn More
              </button>
            </motion.div>
          ))}
        </div>

        {/* Benefits grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: <Gift size={32} />, title: 'Daily Rewards', desc: 'Earn points on every purchase' },
            { icon: <TrendingUp size={32} />, title: 'Streak Bonus', desc: 'Order 7 days straight for bonus' },
            { icon: <Star size={32} />, title: 'VIP Access', desc: 'Unlock secret menu & early access' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism p-8 rounded-2xl text-center"
            >
              <div className="text-primary mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LoyaltySection;

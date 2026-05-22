'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const FoodManagement = () => {
  const [foods, setFoods] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingFood, setIsAddingFood] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'paneer',
    price: 0,
    image: '',
    vegetarian: true,
    spiceLevel: 2,
  });

  const handleAddFood = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/food/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Food item added successfully');
        setFormData({
          name: '',
          description: '',
          category: 'paneer',
          price: 0,
          image: '',
          vegetarian: true,
          spiceLevel: 2,
        });
        setIsAddingFood(false);
      }
    } catch (error) {
      toast.error('Failed to add food item');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold gradient-text">Food Management</h1>
        <button
          onClick={() => setIsAddingFood(!isAddingFood)}
          className="btn-premium flex items-center gap-2"
        >
          <Plus size={20} /> Add Food Item
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search food items..."
          className="w-full pl-12 pr-4 py-3 rounded-lg bg-dark-secondary border border-gray-600 focus:border-primary outline-none"
        />
      </div>

      {/* Add Food Form */}
      {isAddingFood && (
        <motion.form
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleAddFood}
          className="glassmorphism p-6 rounded-2xl space-y-4"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Food Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 rounded-lg bg-dark-secondary border border-gray-600 outline-none"
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              className="px-4 py-2 rounded-lg bg-dark-secondary border border-gray-600 outline-none"
              required
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="px-4 py-2 rounded-lg bg-dark-secondary border border-gray-600 outline-none"
            >
              <option>rotis</option>
              <option>rice</option>
              <option>paneer</option>
              <option>dal</option>
              <option>sabzi</option>
            </select>
            <input
              type="number"
              placeholder="Spice Level (0-5)"
              value={formData.spiceLevel}
              onChange={(e) => setFormData({ ...formData, spiceLevel: parseInt(e.target.value) })}
              className="px-4 py-2 rounded-lg bg-dark-secondary border border-gray-600 outline-none"
              min="0"
              max="5"
            />
          </div>
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-dark-secondary border border-gray-600 outline-none resize-none"
            rows={3}
          />
          <div className="flex gap-4">
            <button type="submit" className="btn-premium flex-1">Save Food Item</button>
            <button
              type="button"
              onClick={() => setIsAddingFood(false)}
              className="flex-1 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10"
            >
              Cancel
            </button>
          </div>
        </motion.form>
      )}

      {/* Food Items Table */}
      <div className="glassmorphism rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-secondary border-b border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Category</th>
              <th className="px-6 py-4 text-left">Price</th>
              <th className="px-6 py-4 text-left">Spice</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {foods.map((food) => (
              <tr key={food._id} className="border-b border-gray-700 hover:bg-dark-secondary/50">
                <td className="px-6 py-4">{food.name}</td>
                <td className="px-6 py-4">{food.category}</td>
                <td className="px-6 py-4 text-primary">₹{food.price}</td>
                <td className="px-6 py-4">{'🌶️'.repeat(food.spiceLevel)}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="text-blue-500 hover:text-blue-400"><Edit2 size={18} /></button>
                  <button className="text-red-500 hover:text-red-400"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default FoodManagement;

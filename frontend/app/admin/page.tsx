'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, ShoppingCart, DollarSign, AlertCircle, Settings, LogOut, Menu, X } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    todayOrders: 0,
  });
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Admin Credentials (HIDDEN)
  const ADMIN_EMAIL = 'kakkedihatti@100';
  const ADMIN_PASSWORD = 'kakke10010@A';

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      toast.success('Admin Login Successful!');
      setEmail('');
      setPassword('');
    } else {
      toast.error('Invalid Credentials');
    }
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/dashboard`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
          },
        }
      );
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/orders`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
          },
        }
      );
      const data = await response.json();
      setOrders(data.orders);
    } catch (error) {
      console.error('Failed to fetch orders');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
      fetchOrders();
      const interval = setInterval(fetchDashboardData, 30000); // Refresh every 30 seconds
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-gradient-to-br from-dark via-dark-secondary to-dark flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glassmorphism p-8 rounded-2xl w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-2">🔥 Admin Panel</h1>
            <p className="text-gray-400">Kakke Di Hatti Business Intelligence</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Admin Email</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-dark-secondary border border-gray-600 focus:border-primary outline-none"
                placeholder="Enter admin email"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-dark-secondary border border-gray-600 focus:border-primary outline-none"
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="btn-premium w-full">
              Login to Admin Panel
            </button>
          </form>
        </motion.div>
      </motion.div>
    );
  }

  // Dashboard Layout
  return (
    <div className="flex h-screen bg-dark">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-dark-secondary border-r border-gray-700 transition-all duration-300 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-700">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-primary hover:text-yellow-400"
          >
            <Menu size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {[
            { id: 'dashboard', label: '📊 Dashboard', icon: TrendingUp },
            { id: 'orders', label: '📦 Orders', icon: ShoppingCart },
            { id: 'users', label: '👥 Users', icon: Users },
            { id: 'revenue', label: '💰 Revenue', icon: DollarSign },
            { id: 'ai-insights', label: '🤖 AI Insights', icon: AlertCircle },
            { id: 'settings', label: '⚙️ Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? 'bg-primary text-dark font-semibold'
                  : 'text-gray-400 hover:bg-dark hover:text-primary'
              }`}
            >
              {isSidebarOpen ? item.label : <item.icon size={20} />}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4">
          <button
            onClick={() => {
              setIsAuthenticated(false);
              toast.success('Logged out');
            }}
            className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} />
            {isSidebarOpen && 'Logout'}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-8"
        >
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <h1 className="text-4xl font-bold gradient-text">Dashboard Overview</h1>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Orders', value: stats.totalOrders, icon: '📦', color: 'from-blue-500' },
                  { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'from-green-500' },
                  { label: 'Total Revenue', value: `₹${stats.totalRevenue}`, icon: '💰', color: 'from-yellow-500' },
                  { label: 'Today Orders', value: stats.todayOrders, icon: '📊', color: 'from-purple-500' },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`glassmorphism p-6 rounded-2xl bg-gradient-to-br ${stat.color}/10`}
                  >
                    <div className="text-4xl mb-2">{stat.icon}</div>
                    <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Orders Chart */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glassmorphism p-6 rounded-2xl"
                >
                  <h2 className="text-xl font-bold mb-4">Orders Trend</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={[
                      { day: 'Mon', orders: 45 },
                      { day: 'Tue', orders: 52 },
                      { day: 'Wed', orders: 48 },
                      { day: 'Thu', orders: 61 },
                      { day: 'Fri', orders: 78 },
                      { day: 'Sat', orders: 95 },
                      { day: 'Sun', orders: 87 },
                    ]}>
                      <CartesianGrid stroke="#333" />
                      <XAxis stroke="#999" />
                      <YAxis stroke="#999" />
                      <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: 'none' }} />
                      <Line type="monotone" dataKey="orders" stroke="#FFD700" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* Revenue Chart */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glassmorphism p-6 rounded-2xl"
                >
                  <h2 className="text-xl font-bold mb-4">Revenue Distribution</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Food', value: 45 },
                          { name: 'Delivery', value: 20 },
                          { name: 'Promo', value: 35 },
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        <Cell fill="#FFD700" />
                        <Cell fill="#FF6B35" />
                        <Cell fill="#10B981" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold gradient-text">Orders Management</h1>
              <div className="glassmorphism rounded-2xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-dark-secondary border-b border-gray-700">
                    <tr>
                      <th className="px-6 py-4 text-left">Order ID</th>
                      <th className="px-6 py-4 text-left">Customer</th>
                      <th className="px-6 py-4 text-left">Amount</th>
                      <th className="px-6 py-4 text-left">Status</th>
                      <th className="px-6 py-4 text-left">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 10).map((order) => (
                      <tr key={order._id} className="border-b border-gray-700 hover:bg-dark-secondary/50 transition">
                        <td className="px-6 py-4 text-sm">{order._id.substring(0, 8)}...</td>
                        <td className="px-6 py-4 text-sm">Customer</td>
                        <td className="px-6 py-4 text-sm text-primary">₹{order.finalAmount}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === 'delivered'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-primary hover:text-yellow-400 text-sm">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* AI Insights Tab */}
          {activeTab === 'ai-insights' && (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold gradient-text">🤖 AI-Powered Insights</h1>
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glassmorphism p-6 rounded-2xl"
                >
                  <h2 className="text-xl font-bold mb-4">📈 Predictive Analytics</h2>
                  <p className="text-gray-400 mb-4">AI predicts next week's revenue: ₹45,000</p>
                  <div className="w-full bg-dark-secondary rounded-lg h-2 overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: '78%' }} />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glassmorphism p-6 rounded-2xl"
                >
                  <h2 className="text-xl font-bold mb-4">🎯 Top Recommendations</h2>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✅ Increase Butter Chicken inventory by 20%</li>
                    <li>✅ Run promo on Biryani (peak demand)</li>
                    <li>✅ Optimize delivery routes (save 15% cost)</li>
                  </ul>
                </motion.div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold gradient-text">Settings</h1>
              <div className="glassmorphism p-6 rounded-2xl">
                <h2 className="text-xl font-bold mb-4">Admin Preferences</h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span>Enable real-time notifications</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span>Auto-refresh dashboard every 30 seconds</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span>Enable dark mode (always on)</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;

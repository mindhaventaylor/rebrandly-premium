// @ts-nocheck
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, Link as LinkIcon, QrCode, ArrowRight, Globe, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { mockAnalytics, mockLinks } from '../../../data/mockData';

const DashboardHome: React.FC = () => {
  const COLORS = ['#6366f1', '#a855f7', '#06b6d4', '#22d3ee', '#c084fc'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back! Here's your link performance overview.</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-brand-indigo-100 dark:bg-brand-indigo-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-brand-indigo-600 dark:text-brand-indigo-400" />
            </div>
            <span className="text-green-600 dark:text-green-400 text-sm font-semibold">+12.5%</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.totalClicks.toLocaleString()}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Total Clicks</p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-brand-purple-100 dark:bg-brand-purple-900/30 rounded-lg">
              <LinkIcon className="w-6 h-6 text-brand-purple-600 dark:text-brand-purple-400" />
            </div>
            <span className="text-green-600 dark:text-green-400 text-sm font-semibold">+5 new</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.totalLinks}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Total Links</p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-brand-cyan-100 dark:bg-brand-cyan-900/30 rounded-lg">
              <QrCode className="w-6 h-6 text-brand-cyan-600 dark:text-brand-cyan-400" />
            </div>
            <span className="text-green-600 dark:text-green-400 text-sm font-semibold">+8.2%</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.qrScans}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">QR Scans</p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-green-600 dark:text-green-400 text-sm font-semibold">Today</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.clicksToday}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Clicks Today</p>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Clicks Over Time Chart */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Clicks Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockAnalytics.clicksByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="clicks" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Device Distribution Chart */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Device Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockAnalytics.clicksByDevice}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ device, percentage }) => `${device}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="clicks"
              >
                {mockAnalytics.clicksByDevice.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Top Links Table */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white">
            Top Performing Links
          </h3>
          <Link
            to="/dashboard/links"
            className="text-brand-indigo-600 dark:text-brand-indigo-400 hover:underline flex items-center space-x-1 text-sm"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Link</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Destination</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Clicks</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">QR Scans</th>
              </tr>
            </thead>
            <tbody>
              {mockLinks.slice(0, 5).map((link) => (
                <tr key={link.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <Globe className="w-4 h-4 text-gray-400" />
                      <a href={link.shortUrl} className="text-brand-indigo-600 dark:text-brand-indigo-400 hover:underline font-medium">
                        {link.slug}
                      </a>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400 truncate max-w-xs">
                    {link.originalUrl}
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-gray-900 dark:text-white">
                    {link.clicks.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-right text-gray-600 dark:text-gray-400">
                    {link.qrScans}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Link
          to="/dashboard/links"
          className="bg-gradient-primary text-white rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300 transform hover:scale-[1.02]"
        >
          <LinkIcon className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-heading font-semibold mb-2">Create New Link</h3>
          <p className="text-white/80 text-sm">Start creating branded short links for your campaigns</p>
        </Link>

        <Link
          to="/dashboard/reports"
          className="bg-white dark:bg-gray-800 border-2 border-brand-indigo-200 dark:border-brand-indigo-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300 transform hover:scale-[1.02]"
        >
          <TrendingUp className="w-8 h-8 text-brand-indigo-600 dark:text-brand-indigo-400 mb-3" />
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-2">View Reports</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Analyze your link performance with detailed analytics</p>
        </Link>

        <Link
          to="/dashboard/teammates"
          className="bg-white dark:bg-gray-800 border-2 border-brand-purple-200 dark:border-brand-purple-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300 transform hover:scale-[1.02]"
        >
          <Users className="w-8 h-8 text-brand-purple-600 dark:text-brand-purple-400 mb-3" />
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-2">Invite Team</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Collaborate with your team on link management</p>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default DashboardHome;

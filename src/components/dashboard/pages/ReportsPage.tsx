// @ts-nocheck
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, TrendingUp, Globe, Monitor } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { mockAnalytics } from '../../../data/mockData';

const ReportsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7days');
  const COLORS = ['#6366f1', '#a855f7', '#06b6d4', '#22d3ee', '#c084fc', '#8b5cf6'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Reports</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Analyze your link performance with detailed analytics
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="24hours">Last 24 hours</option>
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
            <option value="custom">Custom range</option>
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300">
            <Download className="w-5 h-5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-brand-indigo-100 dark:bg-brand-indigo-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-brand-indigo-600 dark:text-brand-indigo-400" />
            </div>
            <span className="text-green-600 dark:text-green-400 text-sm font-semibold">+15.3%</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.clicksThisWeek.toLocaleString()}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Clicks This Week</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-brand-purple-100 dark:bg-brand-purple-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-brand-purple-600 dark:text-brand-purple-400" />
            </div>
            <span className="text-green-600 dark:text-green-400 text-sm font-semibold">+22.1%</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.clicksThisMonth.toLocaleString()}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Clicks This Month</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-brand-cyan-100 dark:bg-brand-cyan-900/30 rounded-lg">
              <Globe className="w-6 h-6 text-brand-cyan-600 dark:text-brand-cyan-400" />
            </div>
            <span className="text-blue-600 dark:text-blue-400 text-sm font-semibold">6 Countries</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.clicksByCountry.length}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Countries Reached</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Monitor className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-gray-600 dark:text-gray-400 text-sm font-semibold">3 Types</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
            {mockAnalytics.clicksByDevice.length}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Device Types</p>
        </motion.div>
      </div>

      {/* Main Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Clicks Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Clicks Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockAnalytics.clicksByDay}>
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
              <Legend />
              <Line
                type="monotone"
                dataKey="clicks"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ fill: '#6366f1', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Traffic Sources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Traffic Sources
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockAnalytics.clicksBySource}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ source, percentage }) => `${source}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="clicks"
              >
                {mockAnalytics.clicksBySource.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Geographic Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Geographic Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockAnalytics.clicksByCountry}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="country" stroke="#9ca3af" fontSize={12} angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="clicks" fill="url(#colorGradient2)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Device Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Device Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockAnalytics.clicksByDevice} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis type="number" stroke="#9ca3af" fontSize={12} />
              <YAxis type="category" dataKey="device" stroke="#9ca3af" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="clicks" fill="url(#colorGradient3)" radius={[0, 8, 8, 0]} />
              <defs>
                <linearGradient id="colorGradient3" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Detailed Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Countries Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Top Countries
          </h3>
          <div className="space-y-3">
            {mockAnalytics.clicksByCountry.map((country, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-gray-500 dark:text-gray-400 font-medium">{index + 1}</span>
                  <span className="text-gray-900 dark:text-white">{country.country}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-primary h-full rounded-full"
                      style={{ width: `${country.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-gray-900 dark:text-white font-semibold w-16 text-right">
                    {country.clicks.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Sources Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated"
        >
          <h3 className="text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
            Top Sources
          </h3>
          <div className="space-y-3">
            {mockAnalytics.clicksBySource.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-gray-500 dark:text-gray-400 font-medium">{index + 1}</span>
                  <span className="text-gray-900 dark:text-white">{source.source}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-purple h-full rounded-full"
                      style={{ width: `${source.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-gray-900 dark:text-white font-semibold w-16 text-right">
                    {source.clicks.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ReportsPage;

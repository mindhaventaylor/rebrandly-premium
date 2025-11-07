import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Check } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { mockIntegrations } from '../../../data/mockData';

const IntegrationsPage: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIntegrations = mockIntegrations.filter(integration => {
    const matchesCategory = filter === 'all' || integration.category === filter;
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['all', 'Browser Extensions', 'Productivity', 'Communications', 'Automation'];

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.Puzzle;
    return Icon;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Integrations</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Connect Rebrandly with your favorite tools and services
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  filter === category
                    ? 'bg-gradient-primary text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category === 'all' ? 'All' : category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => {
          const Icon = getIcon(integration.icon);
          return (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-brand-indigo-100 dark:bg-brand-indigo-900/30 rounded-lg">
                  <Icon className="w-8 h-8 text-brand-indigo-600 dark:text-brand-indigo-400" />
                </div>
                {integration.isConnected && (
                  <span className="flex items-center space-x-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm rounded-full">
                    <Check className="w-4 h-4" />
                    <span>Connected</span>
                  </span>
                )}
              </div>

              <h3 className="text-lg font-heading font-bold text-gray-900 dark:text-white mb-2">
                {integration.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                {integration.description}
              </p>
              <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full mb-4">
                {integration.category}
              </span>

              <button
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  integration.isConnected
                    ? 'border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    : 'bg-gradient-primary text-white hover:shadow-card-hover'
                }`}
              >
                {integration.isConnected ? 'Manage' : 'Connect'}
              </button>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default IntegrationsPage;

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Globe, CheckCircle, Clock, XCircle } from 'lucide-react';
import { mockDomains } from '../../../data/mockData';

const DomainsPage: React.FC = () => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case 'Pending':
        return <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      case 'Inactive':
        return <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400';
      case 'Pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400';
      case 'Inactive':
        return 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400';
      default:
        return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Domains</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your custom branded domains
          </p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300">
          <Plus className="w-5 h-5" />
          <span>Add Domain</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockDomains.map((domain) => (
          <motion.div
            key={domain.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-brand-indigo-100 dark:bg-brand-indigo-900/30 rounded-lg">
                  <Globe className="w-6 h-6 text-brand-indigo-600 dark:text-brand-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
                    {domain.name}
                  </h3>
                  {domain.isDefault && (
                    <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs rounded">
                      Default
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(domain.status)}
                <span className={`px-3 py-1 text-sm rounded-full ${getStatusBadgeColor(domain.status)}`}>
                  {domain.status}
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Links Created</span>
                <span className="font-semibold text-gray-900 dark:text-white">{domain.linksCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Created</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {new Date(domain.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            <button className="w-full px-4 py-2 border-2 border-brand-indigo-200 dark:border-brand-indigo-800 text-brand-indigo-600 dark:text-brand-indigo-400 rounded-lg font-semibold hover:bg-brand-indigo-50 dark:hover:bg-brand-indigo-900/20 transition-colors">
              Manage Domain
            </button>
          </motion.div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-brand-indigo-50 to-brand-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-8 text-center">
        <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-3">
          Boost CTR by 39% with Custom Domains
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
          Use your own branded domain to build trust and increase click-through rates significantly
        </p>
        <button className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300">
          Learn More About Custom Domains
        </button>
      </div>
    </motion.div>
  );
};

export default DomainsPage;

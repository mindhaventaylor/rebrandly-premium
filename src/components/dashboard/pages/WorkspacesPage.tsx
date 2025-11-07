import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, Link as LinkIcon, Globe, MoreVertical } from 'lucide-react';
import { mockWorkspaces } from '../../../data/mockData';

const WorkspacesPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Workspaces</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Organize your links into separate workspaces
          </p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300">
          <Plus className="w-5 h-5" />
          <span>New Workspace</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockWorkspaces.map((workspace) => (
          <motion.div
            key={workspace.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated hover:shadow-card-hover transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-1">
                  {workspace.name}
                </h3>
                <span className="inline-block px-3 py-1 bg-brand-indigo-100 dark:bg-brand-indigo-900/30 text-brand-indigo-600 dark:text-brand-indigo-400 text-sm rounded-full">
                  {workspace.role}
                </span>
              </div>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto bg-brand-purple-100 dark:bg-brand-purple-900/30 rounded-lg mb-2">
                  <Users className="w-6 h-6 text-brand-purple-600 dark:text-brand-purple-400" />
                </div>
                <p className="text-2xl font-heading font-bold text-gray-900 dark:text-white">{workspace.teammates}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Teammates</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto bg-brand-cyan-100 dark:bg-brand-cyan-900/30 rounded-lg mb-2">
                  <LinkIcon className="w-6 h-6 text-brand-cyan-600 dark:text-brand-cyan-400" />
                </div>
                <p className="text-2xl font-heading font-bold text-gray-900 dark:text-white">{workspace.links}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Links</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto bg-green-100 dark:bg-green-900/30 rounded-lg mb-2">
                  <Globe className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-2xl font-heading font-bold text-gray-900 dark:text-white">{workspace.domains}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Domains</p>
              </div>
            </div>

            <button className="w-full mt-6 px-4 py-2 border-2 border-brand-indigo-200 dark:border-brand-indigo-800 text-brand-indigo-600 dark:text-brand-indigo-400 rounded-lg font-semibold hover:bg-brand-indigo-50 dark:hover:bg-brand-indigo-900/20 transition-colors">
              Manage Workspace
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WorkspacesPage;

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Mail, MoreVertical } from 'lucide-react';
import { mockTeammates } from '../../../data/mockData';

const TeammatesPage: React.FC = () => {
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Owner':
        return 'bg-brand-purple-100 dark:bg-brand-purple-900/30 text-brand-purple-600 dark:text-brand-purple-400';
      case 'Admin':
        return 'bg-brand-indigo-100 dark:bg-brand-indigo-900/30 text-brand-indigo-600 dark:text-brand-indigo-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400';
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
          <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Teammates</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Collaborate with your team on link management
          </p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300">
          <Mail className="w-5 h-5" />
          <span>Invite Teammate</span>
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Member</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Role</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Joined</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Last Active</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockTeammates.map((teammate) => (
                <motion.tr
                  key={teammate.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <img
                        src={teammate.avatar}
                        alt={teammate.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{teammate.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{teammate.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 text-sm rounded-full ${getRoleBadgeColor(teammate.role)}`}>
                      {teammate.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                    {new Date(teammate.joinedAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                    {new Date(teammate.lastActive).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default TeammatesPage;

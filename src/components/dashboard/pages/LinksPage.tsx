import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  Download,
  Trash2,
  Edit,
  Copy,
  QrCode,
  BarChart3,
  Share2,
  Link as LinkIcon,
  X,
} from 'lucide-react';
import { mockLinks } from '../../../data/mockData';

const LinksPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [links, setLinks] = useState(mockLinks);
  const [newLink, setNewLink] = useState({
    originalUrl: '',
    slug: '',
    domain: 'rebrand.ly',
    title: '',
  });

  const filteredLinks = links.filter(link =>
    link.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    link.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
    link.originalUrl.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateLink = () => {
    if (!newLink.originalUrl || !newLink.slug) return;

    const link = {
      id: String(links.length + 1),
      originalUrl: newLink.originalUrl,
      shortUrl: `https://${newLink.domain}/${newLink.slug}`,
      slug: newLink.slug,
      domain: newLink.domain,
      title: newLink.title || newLink.slug,
      clicks: 0,
      qrScans: 0,
      createdAt: new Date(),
      workspace: 'Main Workspace',
    };

    setLinks([link, ...links]);
    setShowCreateModal(false);
    setNewLink({ originalUrl: '', slug: '', domain: 'rebrand.ly', title: '' });
  };

  const handleDeleteLink = (id: string) => {
    setLinks(links.filter(link => link.id !== id));
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    // In a real app, show a toast notification
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Links</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and track all your branded short links
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300 transform hover:scale-[1.02]"
        >
          <Plus className="w-5 h-5" />
          <span>Create Link</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search links..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Download className="w-5 h-5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Links Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Short Link
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Destination
                </th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Clicks
                </th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  QR Scans
                </th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLinks.length > 0 ? (
                filteredLinks.map((link) => (
                  <motion.tr
                    key={link.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div>
                        <div className="flex items-center space-x-2">
                          <LinkIcon className="w-4 h-4 text-brand-indigo-600 dark:text-brand-indigo-400" />
                          <a
                            href={link.shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-indigo-600 dark:text-brand-indigo-400 hover:underline font-medium"
                          >
                            {link.shortUrl}
                          </a>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{link.title}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-md">
                        {link.originalUrl}
                      </p>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {link.clicks.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="text-gray-600 dark:text-gray-400">
                        {link.qrScans}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleCopyLink(link.shortUrl)}
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                          title="Copy link"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                          title="QR Code"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                          title="Analytics"
                        >
                          <BarChart3 className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteLink(link.id)}
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500 dark:text-gray-400">
                    No links found. Create your first link to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Link Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
              onClick={() => setShowCreateModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-card-lg max-w-2xl w-full p-8"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
                    Create New Link
                  </h2>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Destination URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.example.com/your-long-url-here"
                      value={newLink.originalUrl}
                      onChange={(e) => setNewLink({ ...newLink, originalUrl: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Domain
                      </label>
                      <select
                        value={newLink.domain}
                        onChange={(e) => setNewLink({ ...newLink, domain: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
                      >
                        <option value="rebrand.ly">rebrand.ly</option>
                        <option value="go.company.com">go.company.com</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Custom slug
                      </label>
                      <input
                        type="text"
                        placeholder="my-link"
                        value={newLink.slug}
                        onChange={(e) => setNewLink({ ...newLink, slug: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Title (optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Link title"
                      value={newLink.title}
                      onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
                    />
                  </div>

                  {newLink.domain && newLink.slug && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Preview:</p>
                      <p className="text-brand-indigo-600 dark:text-brand-indigo-400 font-medium">
                        https://{newLink.domain}/{newLink.slug}
                      </p>
                    </div>
                  )}

                  <div className="flex space-x-4 pt-4">
                    <button
                      onClick={handleCreateLink}
                      disabled={!newLink.originalUrl || !newLink.slug}
                      className="flex-1 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Create Link
                    </button>
                    <button
                      onClick={() => setShowCreateModal(false)}
                      className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LinksPage;

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Eye, Edit, Share2, Palette } from 'lucide-react';

const LinkGalleryPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">Link Gallery</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Create beautiful "link in bio" pages for your social media
          </p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300">
          <Plus className="w-5 h-5" />
          <span>Create Gallery</span>
        </button>
      </div>

      <div className="bg-gradient-to-br from-brand-indigo-50 to-brand-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-12 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="p-4 bg-gradient-primary rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <Palette className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-4">
            Centralize Your Social Media Links
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Create a custom landing page that houses all your important links. Perfect for Instagram, TikTok, Twitter, and more.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated">
              <div className="p-3 bg-brand-indigo-100 dark:bg-brand-indigo-900/30 rounded-lg w-fit mb-4">
                <Edit className="w-6 h-6 text-brand-indigo-600 dark:text-brand-indigo-400" />
              </div>
              <h3 className="font-heading font-bold text-gray-900 dark:text-white mb-2">Easy to Create</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Build your gallery in minutes with our intuitive editor
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated">
              <div className="p-3 bg-brand-purple-100 dark:bg-brand-purple-900/30 rounded-lg w-fit mb-4">
                <Palette className="w-6 h-6 text-brand-purple-600 dark:text-brand-purple-400" />
              </div>
              <h3 className="font-heading font-bold text-gray-900 dark:text-white mb-2">Fully Customizable</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Match your brand with custom colors, fonts, and layouts
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 card-elevated">
              <div className="p-3 bg-brand-cyan-100 dark:bg-brand-cyan-900/30 rounded-lg w-fit mb-4">
                <Share2 className="w-6 h-6 text-brand-cyan-600 dark:text-brand-cyan-400" />
              </div>
              <h3 className="font-heading font-bold text-gray-900 dark:text-white mb-2">Share Anywhere</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Use your custom link across all social media platforms
              </p>
            </div>
          </div>

          <button className="mt-8 px-8 py-4 bg-gradient-primary text-white rounded-lg font-semibold text-lg hover:shadow-card-hover transition-all duration-300 transform hover:scale-[1.02]">
            Create Your First Gallery
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default LinkGalleryPage;

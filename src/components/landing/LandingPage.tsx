import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Link as LinkIcon,
  BarChart3,
  Users,
  Globe,
  Zap,
  Shield,
  ChevronDown,
  Check,
  TrendingUp,
  Target,
  Lock,
  Award,
  Sparkles,
  ArrowRight,
  Moon,
  Sun,
  QrCode,
  Copy,
  Share2,
  Edit,
  Menu,
  X,
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const LandingPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [qrSize, setQrSize] = useState('128px');

  const tabs = ['Create', 'Customize', 'Share', 'Track'];

  const features = [
    {
      icon: LinkIcon,
      title: 'Branded Links',
      description: 'Create custom short links that match your brand and boost click-through rates by 39%',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Track every click with detailed analytics including geography, devices, and traffic sources',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Manage links across workspaces with role-based permissions for your entire team',
    },
    {
      icon: Globe,
      title: 'Custom Domains',
      description: 'Use your own domain for maximum brand consistency and trust',
    },
    {
      icon: Zap,
      title: 'API & Integrations',
      description: 'Connect to 1,000+ apps including Slack, Zapier, and Google Analytics',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'SOC 2, HIPAA, and GDPR compliant with 99.99% uptime guarantee',
    },
  ];

  const teamTypes = [
    { name: 'Marketing Teams', icon: Target },
    { name: 'Sales Teams', icon: TrendingUp },
    { name: 'Support Teams', icon: Users },
    { name: 'Product Teams', icon: Sparkles },
    { name: 'Content Teams', icon: Edit },
    { name: 'Social Media Teams', icon: Share2 },
  ];

  const clientLogos = [
    'ABB', 'Paramount', 'Toyota', 'Oracle', 'Cisco', 'Salesforce',
    'IBM', 'Adobe', 'Microsoft', 'Amazon', 'Intel', 'HP',
  ];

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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Announcement Banner */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-primary text-white py-2 px-4 text-center text-sm"
      >
        Connect Rebrandly to your favorite tools with webhooks.{' '}
        <a href="#integrations" className="font-semibold underline">
          Learn more
        </a>
      </motion.div>

      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">Rb</span>
                </div>
                <span className="text-xl font-heading font-bold dark:text-white">Rebrandly</span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-6">
                <div className="relative group">
                  <button className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400">
                    <span>Platform</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
                <div className="relative group">
                  <button className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400">
                    <span>Solutions</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
                <div className="relative group">
                  <button className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400">
                    <span>Resources</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
                <a href="#pricing" className="text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400">
                  Pricing
                </a>
              </nav>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-gray-700" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-300" />
                )}
              </button>
              <Link
                to="/login"
                className="hidden md:inline-block text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600 dark:hover:text-brand-indigo-400"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="hidden md:inline-block px-6 py-2 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                Start for free
              </Link>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 dark:text-white" />
                ) : (
                  <Menu className="w-6 h-6 dark:text-white" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="flex flex-col space-y-4">
                <a href="#platform" className="text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600">Platform</a>
                <a href="#solutions" className="text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600">Solutions</a>
                <a href="#resources" className="text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600">Resources</a>
                <a href="#pricing" className="text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600">Pricing</a>
                <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-brand-indigo-600">Log in</Link>
                <Link
                  to="/signup"
                  className="px-6 py-2 bg-gradient-primary text-white rounded-lg font-semibold text-center"
                >
                  Start for free
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo-50 to-brand-purple-50 dark:from-gray-900 dark:to-gray-800 opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl lg:text-7xl font-heading font-bold text-gray-900 dark:text-white mb-6">
              Smarter links,
              <br />
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                better results
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Rebrandly is more than a URL shortener--it's a smart link platform that boosts click-through rates by 39% while helping you prove campaign ROI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link
                to="/signup"
                className="px-8 py-4 bg-gradient-primary text-white rounded-lg font-semibold text-lg hover:shadow-card-hover transition-all duration-300 transform hover:scale-105"
              >
                Start for free
              </Link>
              <button className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-700 rounded-lg font-semibold text-lg hover:shadow-card-hover transition-all duration-300">
                Get a demo
              </button>
            </div>

            {/* Compliance Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>SOC II Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="w-5 h-5" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span>GDPR Ready</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5" />
                <span>99.99% Uptime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-8">
              Join 1.5M+ brands who transform their links with Rebrandly
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {clientLogos.map((logo, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg card-elevated"
                >
                  <span className="text-xl font-semibold text-gray-600 dark:text-gray-400">{logo}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Link Shortener Demo */}
      <section className="py-20 bg-gradient-to-br from-brand-indigo-50 to-brand-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-card-lg p-8"
          >
            <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-6 text-center">
              Try it yourself
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Enter your long URL
                </label>
                <input
                  type="url"
                  placeholder="https://www.example.com/very-long-url-here"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Domain
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white">
                    <option>rebrand.ly</option>
                    <option>go.brand.com</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Custom slug (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="my-link"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-indigo-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  QR Code Size:
                </label>
                <select
                  value={qrSize}
                  onChange={(e) => setQrSize(e.target.value)}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm dark:bg-gray-700 dark:text-white"
                >
                  <option value="64px">64px</option>
                  <option value="128px">128px</option>
                  <option value="256px">256px</option>
                  <option value="512px">512px</option>
                  <option value="SVG">SVG</option>
                </select>
              </div>
              <button className="w-full px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-card-hover transition-all duration-300 transform hover:scale-[1.02]">
                Create short link
              </button>
              <div className="flex items-center justify-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <QrCode className="w-4 h-4" />
                  <span>QR Code</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <BarChart3 className="w-4 h-4" />
                  <span>Analytics</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team-Focused Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <h2 className="text-4xl font-heading font-bold text-gray-900 dark:text-white mb-12 text-center">
              Built for the teams that share links
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamTypes.map((team, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl card-elevated hover:shadow-card-hover transition-all duration-300"
                >
                  <team.icon className="w-12 h-12 text-brand-indigo-600 dark:text-brand-indigo-400 mb-4" />
                  <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-2">
                    {team.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Create branded links that boost engagement and track performance across all campaigns.
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section with Tabs */}
      <section className="py-20 bg-gradient-to-br from-brand-indigo-50 to-brand-cyan-50 dark:from-gray-800 dark:to-gray-900" id="platform">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-heading font-bold text-gray-900 dark:text-white mb-12 text-center">
              Why teams choose Rebrandly
            </h2>

            {/* Tabs */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex bg-white dark:bg-gray-800 rounded-lg p-1 shadow-card">
                {tabs.map((tab, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                      activeTab === index
                        ? 'bg-gradient-primary text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-6 bg-white dark:bg-gray-800 rounded-xl card-elevated hover:shadow-card-hover transition-all duration-300"
                >
                  <feature.icon className="w-12 h-12 text-brand-purple-600 dark:text-brand-purple-400 mb-4" />
                  <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              <div className="text-center">
                <div className="text-4xl font-heading font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  1.5M+
                </div>
                <div className="text-gray-600 dark:text-gray-400">Customers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-heading font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  50M+
                </div>
                <div className="text-gray-600 dark:text-gray-400">Links Created</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-heading font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  100K+
                </div>
                <div className="text-gray-600 dark:text-gray-400">Developers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-heading font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  3B+
                </div>
                <div className="text-gray-600 dark:text-gray-400">Clicks/Month</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
              Ready to do more?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of teams already using Rebrandly to create smarter links and prove their ROI.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center px-8 py-4 bg-white text-brand-indigo-600 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              Start for free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-heading font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">Rb</span>
              </div>
              <span className="text-white font-heading font-bold">Rebrandly</span>
            </div>
            <p className="text-sm">2024 Rebrandly. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

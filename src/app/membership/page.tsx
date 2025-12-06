'use client';

import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { FaLock, FaKey, FaHeart, FaUsers, FaEnvelope, FaTimes } from 'react-icons/fa';
import SubscriberSpotlight from '@/components/SubscriberSpotlight';

const Membership = () => {
  const [stats, setStats] = useState({ members: 0, subscribers: 0 });
  const [loading, setLoading] = useState(true);
  const [showUsdtModal, setShowUsdtModal] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats');
        if (response.ok) {
          const data = await response.json();
          setStats(data);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Left Sidebar - Stats & Elite Members */}
        <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
          {/* Paid Members Stats */}
          <div className="rounded-lg backdrop-blur-sm bg-black/10 light:bg-white/20 border border-white/5 p-4">
            <h3 className="text-lg font-bold mb-3 text-cyber-green">Paid Members</h3>
            <div className="bg-terminal-bg border-l-4 border-cyber-green p-3 font-mono text-sm">
              <div className="flex items-center space-x-3">
                <span className="text-cyber-green">$</span>
                <span className="text-cyber-green font-bold">count</span>
                <span className="text-white">{loading ? '...' : stats.members}</span>
              </div>
              <div className="flex items-center space-x-2 mt-1 text-xs text-gray-400">
                <span className="text-cyber-green">{'>'}</span>
                <span>status:</span>
                <span className="text-cyber-blue">active</span>
                <span className="text-cyber-green animate-pulse">{'█'}</span>
              </div>
            </div>
          </div>

          {/* Newsletter Subscribers Stats */}
          <div className="rounded-lg backdrop-blur-sm bg-black/10 light:bg-white/20 border border-white/5 p-4">
            <h3 className="text-lg font-bold mb-3 text-cyber-green">Newsletter Subscribers</h3>
            <div className="bg-terminal-bg border-l-4 border-cyber-blue p-3 font-mono text-sm">
              <div className="flex items-center space-x-3">
                <span className="text-cyber-blue">$</span>
                <span className="text-cyber-blue font-bold">count</span>
                <span className="text-white">{loading ? '...' : stats.subscribers}</span>
              </div>
              <div className="flex items-center space-x-2 mt-1 text-xs text-gray-400">
                <span className="text-cyber-blue">{'>'}</span>
                <span>status:</span>
                <span className="text-cyber-green">subscribed</span>
                <span className="text-cyber-blue animate-pulse">{'█'}</span>
              </div>
            </div>
          </div>

          {/* Elite Members */}
          <SubscriberSpotlight 
            type="tiers" 
            title="Elite Members" 
            className="sticky top-20"
          />
        </div>
        
        {/* Main Content */}
        <div className="lg:col-span-3 order-1 lg:order-2">
          <div className="rounded-2xl backdrop-blur-sm bg-black/20 light:bg-white/30 border border-white/10 p-6 lg:p-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 lg:mb-8 text-center !text-gray-900 dark:!text-white">
              Membership Access
            </h1>
          {/* Introduction */}
          <div className="rounded-2xl backdrop-blur-sm bg-black/20 light:bg-white/30 border border-white/10 p-6 mb-8">
            <div className="flex items-center justify-center mb-4">
              <FaLock className="text-3xl text-green-600 dark:text-cyber-green mr-3" />
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">
                Password-Protected Content
              </h2>
            </div>
            <p className="text-gray-800 dark:text-gray-300 leading-relaxed text-center">
              Hi everyone,
            </p>
            <br />
            <p className="text-gray-800 dark:text-gray-300 leading-relaxed">
              To comply with security guidelines, all active machine writeups on my platform are now password-protected. Each machine has its own unique password to keep the content secure and exclusive for members. This protects the learning integrity of HackTheBox and ensures your access remains safe.
            </p>
            <br />
            <p className="text-gray-800 dark:text-gray-300 leading-relaxed text-center font-semibold">
              <span className="text-green-600 dark:text-cyber-green">Membership</span>, will give you full access to all passwords and exclusive writeups. Please avoid alias emails when subscribing.
            </p>
          </div>

          {/* How to Access Section */}
          <div className="rounded-2xl backdrop-blur-sm bg-black/20 light:bg-white/30 border border-white/10 p-6 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100 text-center">
              How to Access Your Writeups
            </h3>

            {/* Step 1 */}
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-600 dark:bg-cyber-green text-white rounded-full flex items-center justify-center font-bold mr-3">
                  1
                </div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Join the Membership</h4>
              </div>
              <p className="text-gray-800 dark:text-gray-300 mb-4 ml-11">
                You can subscribe using either of these platforms:
              </p>
              <div className="ml-11 space-y-3">
                <div className="flex items-center">
                  <span className="text-green-600 dark:text-cyber-blue mr-2">🔹</span>
                  <span className="text-gray-800 dark:text-gray-300">Ko-fi Membership: </span>
                  <a 
                    href="https://ko-fi.com/andres__" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-600 dark:text-cyber-green hover:text-blue-600 dark:hover:text-cyber-blue transition-colors ml-1 underline"
                  >
                    https://ko-fi.com/andres__
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="text-green-600 dark:text-cyber-blue mr-2">🔹</span>
                  <span className="text-gray-800 dark:text-gray-300">BuyMeACoffee Membership: </span>
                  <a 
                    href="https://buymeacoffee.com/0xjerry/membership" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-600 dark:text-cyber-green hover:text-blue-600 dark:hover:text-cyber-blue transition-colors ml-1 underline"
                  >
                    https://buymeacoffee.com/0xjerry/membership
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="text-green-600 dark:text-cyber-blue mr-2">🔹</span>
                  <span className="text-gray-800 dark:text-gray-300">USDT (TRC20): </span>
                  <button
                    onClick={() => setShowUsdtModal(true)}
                    className="text-green-600 dark:text-cyber-green hover:text-blue-600 dark:hover:text-cyber-blue transition-colors ml-1 underline cursor-pointer"
                  >
                    Alternative payment option
                  </button>
                </div>
              </div>

            </div>

            {/* Step 2 */}
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-600 dark:bg-cyber-green text-white rounded-full flex items-center justify-center font-bold mr-3">
                  2
                </div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Unlock Full Writeups</h4>
              </div>
              <div className="ml-11">
                <p className="text-gray-800 dark:text-gray-300">
                  After getting membership, simply login to access writeups.
                </p>
              </div>
            </div>
          </div>

          {/* No Pressure Section */}
          <div className="rounded-2xl backdrop-blur-sm bg-black/20 light:bg-white/30 border border-white/10 p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <FaHeart className="text-2xl text-red-500 mr-3" />
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">No Pressure</h3>
            </div>
            <p className="text-gray-800 dark:text-gray-300 leading-relaxed mb-4">
              Membership is completely optional — no worries if it&apos;s not for you. Thank you for the support and understanding. ❤️
            </p>
            <p className="text-gray-800 dark:text-gray-300 font-semibold">
              Best regards,<br />
              <span className="text-green-600 dark:text-cyber-green">0xJerry</span>
            </p>
          </div>

          {/* USDT Modal */}
          {showUsdtModal && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
              <div className="bg-black/90 border border-cyber-green rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-cyber-green">💰 USDT Payment (TRC20)</h3>
                  <button onClick={() => setShowUsdtModal(false)} className="text-gray-400 hover:text-white">
                    <FaTimes size={24} />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-terminal-bg border-l-4 border-cyber-green p-4">
                    <h4 className="font-bold text-cyber-green mb-2">Root Access - $3/month</h4>
                    <p className="text-gray-300 text-sm">Membership: $3 + Network fee: ~$1 = <strong>4 USDT total</strong></p>
                  </div>
                  
                  <div className="bg-terminal-bg border-l-4 border-cyber-purple p-4">
                    <h4 className="font-bold text-cyber-purple mb-2">Sudo Access - $5/month</h4>
                    <p className="text-gray-300 text-sm">Membership: $5 + Network fee: ~$1 = <strong>6 USDT total</strong></p>
                  </div>
                  
                  <div className="bg-terminal-bg border border-cyber-blue/30 p-4 rounded">
                    <p className="text-gray-300 mb-2"><strong>Send USDT (TRC20) to:</strong></p>
                    <code className="text-cyber-green text-sm break-all">TPck4HN2DP3eBC6EeC7jGc5jDpTDKmi6dG</code>
                  </div>
                  
                  <div className="bg-yellow-900/20 border border-yellow-500/50 p-4 rounded">
                    <p className="text-yellow-400 text-sm mb-2"><strong>After payment, email to:</strong> <a href="mailto:admin@jerome.co.in" className="underline">admin@jerome.co.in</a></p>
                    <ul className="text-gray-300 text-sm space-y-1 ml-4">
                      <li>• Payment screenshot</li>
                      <li>• Transaction hash/ID</li>
                      <li>• Membership tier (Root or Sudo)</li>
                      <li>• Your email for access</li>
                    </ul>
                    <p className="text-gray-400 text-xs mt-2 italic">Access granted within 24 hours</p>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setShowUsdtModal(false)}
                    className="px-6 py-2 bg-cyber-green text-black rounded hover:bg-cyber-blue transition-colors font-bold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Quick Access Buttons */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="https://ko-fi.com/andres__"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-6 py-3 bg-green-600 dark:bg-cyber-green text-white rounded-lg hover:bg-green-700 dark:hover:bg-cyber-blue transition-all duration-300 hover:transform hover:scale-105"
            >
              <FaKey className="mr-2" />
              Ko-fi Membership
            </a>
            <a
              href="https://buymeacoffee.com/0xjerry/membership"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-6 py-3 bg-blue-600 dark:bg-cyber-purple text-white rounded-lg hover:bg-blue-700 dark:hover:bg-cyber-blue transition-all duration-300 hover:transform hover:scale-105"
            >
              <FaKey className="mr-2" />
              BuyMeACoffee Membership
            </a>
          </div>

          {/* Legal Links */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
              By subscribing, you agree to our:
            </p>
            <div className="flex justify-center space-x-6">
              <a
                href="/terms"
                className="text-green-600 dark:text-cyber-green hover:text-blue-600 dark:hover:text-cyber-blue transition-colors underline text-sm"
              >
                Terms & Conditions
              </a>
              <a
                href="/privacy"
                className="text-green-600 dark:text-cyber-green hover:text-blue-600 dark:hover:text-cyber-blue transition-colors underline text-sm"
              >
                Privacy Policy
              </a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Membership;

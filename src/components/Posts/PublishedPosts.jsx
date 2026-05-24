import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { FiCheckCircle, FiTrendingUp, FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';
import { SOCIAL_PLATFORMS } from '../../data/platforms';
import { useDashboard } from '../../contexts/DashboardContext';

const PublishedPosts = () => {
  const { state } = useDashboard();
  const [selectedPost, setSelectedPost] = useState(null);

  const publishedPosts = (state.scheduledPosts || [])
  .filter(post => post.status === 'published')
  .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  
  const getEngagement = () => ({
    likes: Math.floor(Math.random() * 1000) + 50,
    comments: Math.floor(Math.random() * 100) + 5,
    shares: Math.floor(Math.random() * 50) + 2,
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header Stats */}
      <div className="glass-card p-6">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-green-500">Published Posts</h2>
            <p className="text-sm text-gray-500 mt-1">Track your published content performance</p>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">{publishedPosts.length}</p>
              <p className="text-xs text-gray-400">Total Posts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-500">
                {publishedPosts.filter(p => new Date(p.publishedAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
              </p>
              <p className="text-xs text-gray-400">This Week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {publishedPosts.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <FiCheckCircle className="mx-auto text-4xl text-gray-400 mb-3" />
            <p className="text-gray-500">No published posts yet</p>
            <p className="text-sm text-gray-400">Your published posts will appear here</p>
          </div>
        ) : (
          publishedPosts.map(post => {
            const platform = SOCIAL_PLATFORMS.find(p => p.id === post.platform);
            const engagement = getEngagement();
            
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-5 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="text-2xl">{platform?.icon}</div>
                      <span className="font-semibold">{platform?.name}</span>
                      <span className="text-xs text-gray-400">
                        {formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{post.content}</p>
                  </div>
                  
                  <div className="flex gap-4 sm:flex-col justify-center">
                    <div className="flex items-center gap-1">
                      <FiHeart className="text-pink-500" />
                      <span className="text-sm font-semibold">{engagement.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiMessageCircle className="text-blue-500" />
                      <span className="text-sm font-semibold">{engagement.comments}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiShare2 className="text-green-500" />
                      <span className="text-sm font-semibold">{engagement.shares}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <FiTrendingUp className="text-green-500" />
                      <span className="text-green-500">+12.5% engagement rate</span>
                    </div>
                    <button className="text-purple-500 hover:text-purple-600">View Insights →</button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default PublishedPosts;
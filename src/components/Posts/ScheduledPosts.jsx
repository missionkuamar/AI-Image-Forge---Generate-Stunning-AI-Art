import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, formatDistanceToNow } from 'date-fns';
import { FiMoreVertical, FiTrash2, FiEdit, FiSend, FiInstagram, FiYoutube } from 'react-icons/fi';
import { useDashboard } from '../../contexts/DashboardContext';
import PostModal from './PostModal';
import toast from 'react-hot-toast';

const ScheduledPosts = () => {
  const { state, deletePost } = useDashboard();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');

  const filteredPosts = state.scheduledPosts
    .filter(post => filterPlatform === 'all' || post.platform === filterPlatform)
    .filter(post => post.content.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate));

  const getPlatformIcon = (platform) => {
    return platform === 'instagram' ? <FiInstagram className="text-pink-500" /> : <FiYoutube className="text-red-500" />;
  };

  const handleDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <p>Are you sure you want to delete this post?</p>
        <div className="flex gap-2">
          <button
            onClick={() => {
              deletePost(id);
              toast.dismiss(t.id);
              toast.success('Post deleted successfully');
            }}
            className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm"
          >
            Delete
          </button>
          <button onClick={() => toast.dismiss(t.id)} className="px-3 py-1 bg-gray-500 text-white rounded-lg text-sm">
            Cancel
          </button>
        </div>
      </div>
    ), { duration: 5000 });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Content Scheduler</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and schedule your future posts</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-2xl transition-all transform hover:scale-105 font-semibold flex items-center gap-2"
          >
            <FiSend />
            Schedule Post
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
          >
            <option value="all">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="youtube">YouTube</option>
          </select>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
          <AnimatePresence>
            {filteredPosts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-2 text-center py-12"
              >
                <p className="text-gray-500">No scheduled posts found. Create your first post!</p>
              </motion.div>
            ) : (
              filteredPosts.map(post => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -2 }}
                  className="group relative bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 hover:shadow-xl transition-all"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      {getPlatformIcon(post.platform)}
                      <span className="text-xs font-semibold uppercase px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                        {post.platform}
                      </span>
                      <span className="text-xs text-gray-500">
                        {format(new Date(post.scheduledDate), 'MMM dd, yyyy')}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">{post.content}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">
                      {formatDistanceToNow(new Date(post.scheduledDate), { addSuffix: true })}
                    </span>
                    <span className="px-2 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 text-xs">
                      {post.mediaType || 'image'}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <PostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default ScheduledPosts;
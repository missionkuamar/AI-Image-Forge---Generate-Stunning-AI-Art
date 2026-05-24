import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, formatDistanceToNow } from 'date-fns';
import { FiTrash2, FiEdit2, FiSend, FiClock, FiCheckCircle, FiX, FiCalendar, FiMoreVertical } from 'react-icons/fi';
import { SOCIAL_PLATFORMS } from '../../data/platforms';
import { useDashboard } from '../../contexts/DashboardContext';
import toast from 'react-hot-toast';

const ScheduledPostsList = () => {
  const { state, deletePost } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedPost, setSelectedPost] = useState(null);

  const scheduledPosts = state.scheduledPosts
    ?.filter(post => post.status === 'scheduled')
    .filter(post => filterPlatform === 'all' || post.platform === filterPlatform)
    .filter(post => post.content.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate));

  const handlePublishNow = (post) => {
    toast.success(`Post published on ${SOCIAL_PLATFORMS.find(p => p.id === post.platform)?.name}!`);
  };

  const handleDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-2 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl">
        <p className="font-semibold">Delete this post?</p>
        <p className="text-sm text-gray-500">This action cannot be undone.</p>
        <div className="flex gap-2 mt-2">
          <button 
            onClick={() => { deletePost(id); toast.dismiss(t.id); toast.success('Post deleted'); }} 
            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600"
          >
            Delete
          </button>
          <button 
            onClick={() => toast.dismiss(t.id)} 
            className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-lg text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    ), { duration: 5000, style: { background: 'transparent', boxShadow: 'none' } });
  };

  const getStatusColor = (date) => {
    const daysDiff = Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
    if (daysDiff < 0) return 'text-red-500 bg-red-100 dark:bg-red-900/30';
    if (daysDiff < 1) return 'text-orange-500 bg-orange-100 dark:bg-orange-900/30';
    return 'text-green-500 bg-green-100 dark:bg-green-900/30';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Scheduled Posts</p>
              <p className="text-2xl font-bold text-orange-500">{scheduledPosts?.length}</p>
            </div>
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <FiClock className="text-orange-500 text-2xl" />
            </div>
          </div>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">This Week</p>
              <p className="text-2xl font-bold text-purple-500">
                {scheduledPosts?.filter(p => new Date(p.scheduledDate) - new Date() < 7 * 24 * 60 * 60 * 1000).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <FiCalendar className="text-purple-500 text-2xl" />
            </div>
          </div>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Platforms</p>
              <p className="text-2xl font-bold text-pink-500">{new Set(scheduledPosts?.map(p => p.platform)).size}</p>
            </div>
            <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center">
              <FiSend className="text-pink-500 text-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search scheduled posts..."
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
            {SOCIAL_PLATFORMS.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded-lg text-sm transition ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-lg text-sm transition ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {/* Posts Display */}
      <div className={viewMode === 'grid' 
        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' 
        : 'space-y-3'
      }>
        <AnimatePresence>
          {scheduledPosts?.length === 0 ? (
            <div className="glass-card p-12 text-center col-span-full">
              <FiClock className="mx-auto text-4xl text-gray-400 mb-3" />
              <p className="text-gray-500">No scheduled posts</p>
              <p className="text-sm text-gray-400">Create a new post from the Schedule Post section</p>
            </div>
          ) : (
            scheduledPosts?.map(post => {
              const platform = SOCIAL_PLATFORMS.find(p => p.id === post.platform);
              const daysLeft = Math.ceil((new Date(post.scheduledDate) - new Date()) / (1000 * 60 * 60 * 24));
              
              return (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -2 }}
                  className="glass-card p-4 hover:shadow-xl transition-all"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className="text-2xl">{platform?.icon}</div>
                      <div>
                        <p className="font-semibold text-sm">{platform?.name}</p>
                        <p className="text-xs text-gray-400">
                          {format(new Date(post.scheduledDate), 'MMM dd, yyyy • hh:mm a')}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handlePublishNow(post)}
                        className="p-1.5 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 hover:bg-green-200 transition"
                        title="Publish Now"
                      >
                        <FiSend size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-1.5 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 hover:bg-red-200 transition"
                        title="Delete"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-3">
                    {post.content}
                  </p>
                  
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.scheduledDate)}`}>
                      {daysLeft < 0 ? 'Overdue' : daysLeft === 0 ? 'Today' : `${daysLeft} days left`}
                    </div>
                    <div className="text-xs text-gray-400">
                      {formatDistanceToNow(new Date(post.scheduledDate), { addSuffix: true })}
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ScheduledPostsList;
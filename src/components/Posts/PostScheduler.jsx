import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, formatDistanceToNow } from 'date-fns';
import { FiMoreVertical, FiTrash2, FiEdit, FiSend, FiInstagram, FiYoutube, FiFacebook, FiTwitter, FiLinkedin, FiSend as FiTelegram, FiMessageCircle, FiTwitch, FiGrid } from 'react-icons/fi';
import { TfiPinterestAlt } from "react-icons/tfi";
import { FaSnapchat } from "react-icons/fa";
import { SOCIAL_PLATFORMS } from '../../data/platforms';
import { useDashboard } from '../../contexts/DashboardContext';
import toast from 'react-hot-toast';
import { FaTiktok } from "react-icons/fa6";
const getPlatformIcon = (platformId) => {
  const icons = {
    instagram: <FiInstagram />,
    youtube: <FiYoutube />,
    facebook: <FiFacebook />,
    twitter: <FiTwitter />,
    linkedin: <FiLinkedin />,
    tiktok: <FiTikTok />,
    pinterest: <TfiPinterestAlt />,
    snapchat: <FaSnapchat />,
    telegram: <FiTelegram />,
    whatsapp: <FiMessageCircle />,
    discord: <FiMessageCircle />,
    twitch: <FiTwitch />
  };
  return icons[platformId] || <FiGrid />;
};

const PostScheduler = () => {
  const { state, deletePost } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  const filteredPosts = state.scheduledPosts
    ?.filter(post => filterPlatform === 'all' || post.platform === filterPlatform)
    .filter(post => filterStatus === 'all' || post.status === filterStatus)
    .filter(post => post.content.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate));

  const handleDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <p>Delete this post permanently?</p>
        <div className="flex gap-2">
          <button onClick={() => { deletePost(id); toast.dismiss(t.id); toast.success('Deleted'); }} className="px-3 py-1 bg-red-500 text-white rounded-lg">Delete</button>
          <button onClick={() => toast.dismiss(t.id)} className="px-3 py-1 bg-gray-500 text-white rounded-lg">Cancel</button>
        </div>
      </div>
    ), { duration: 5000 });
  };

  const stats = {
    total: state.scheduledPosts?.length,
    scheduled: state.scheduledPosts?.filter(p => p.status === 'scheduled').length,
    draft: state.scheduledPosts?.filter(p => p.status === 'draft').length,
    platforms: new Set(state.scheduledPosts?.map(p => p.platform)).size
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      {/* Header Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-xl">
          <p className="text-2xl font-bold">{stats.total}</p>
          <p className="text-xs text-gray-500">Total Posts</p>
        </div>
        <div className="p-3 bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-xl">
          <p className="text-2xl font-bold">{stats.scheduled}</p>
          <p className="text-xs text-gray-500">Scheduled</p>
        </div>
        <div className="p-3 bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 rounded-xl">
          <p className="text-2xl font-bold">{stats.draft}</p>
          <p className="text-xs text-gray-500">Drafts</p>
        </div>
        <div className="p-3 bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl">
          <p className="text-2xl font-bold">{stats.platforms}</p>
          <p className="text-xs text-gray-500">Platforms</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search posts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
        />
        <select value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <option value="all">All Platforms</option>
          {SOCIAL_PLATFORMS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <option value="all">All Status</option>
          <option value="scheduled">Scheduled</option>
          <option value="draft">Draft</option>
        </select>
        <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-xl">
          <button onClick={() => setViewMode('grid')} className={`px-3 py-1 rounded-lg ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}>Grid</button>
          <button onClick={() => setViewMode('list')} className={`px-3 py-1 rounded-lg ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 shadow' : ''}`}>List</button>
        </div>
      </div>

      {/* Posts Display */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto' : 'space-y-3 max-h-[600px] overflow-y-auto'}>
        <AnimatePresence>
          {filteredPosts?.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500">No posts found. Create your first post!</p>
            </div>
          ) : (
            filteredPosts?.map(post => {
              const platform = SOCIAL_PLATFORMS.find(p => p.id === post.platform);
              return (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -2 }}
                  className={`group relative ${viewMode === 'grid' ? 'bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4' : 'bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3'} hover:shadow-xl transition-all`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`text-xl ${platform?.bgColor}`}>{getPlatformIcon(post.platform)}</div>
                      <span className="text-xs font-semibold px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                        {platform?.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {format(new Date(post.scheduledDate), 'MMM dd, hh:mm a')}
                      </span>
                    </div>
                    <button onClick={() => handleDelete(post.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500">
                      <FiTrash2 />
                    </button>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">{post.content}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">{formatDistanceToNow(new Date(post.scheduledDate), { addSuffix: true })}</span>
                    <div className="flex gap-1">
                      <span className={`px-2 py-1 rounded-full text-xs ${post.status === 'scheduled' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                        {post.status}
                      </span>
                      <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-600 text-xs">{post.mediaType}</span>
                    </div>
                  </div>
                  {post.files && post.files.length > 0 && (
                    <div className="mt-2 text-xs text-gray-400">📎 {post.files.length} file(s)</div>
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default PostScheduler;
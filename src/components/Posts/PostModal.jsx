import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiInstagram, FiYoutube, FiCalendar, FiType, FiImage } from 'react-icons/fi';
import { useDashboard } from '../../contexts/DashboardContext';
import toast from 'react-hot-toast';

const PostModal = ({ isOpen, onClose }) => {
  const { addPost } = useDashboard();
  const [formData, setFormData] = useState({
    platform: 'instagram',
    content: '',
    scheduledDate: '',
    mediaType: 'image'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.content.trim()) {
      toast.error('Please enter post content');
      return;
    }
    if (!formData.scheduledDate) {
      toast.error('Please select a date and time');
      return;
    }
    
    addPost(formData);
    toast.success('Post scheduled successfully!');
    onClose();
    setFormData({ platform: 'instagram', content: '', scheduledDate: '', mediaType: 'image' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="glass-card max-w-2xl w-full p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold gradient-text">Schedule New Content</h3>
                <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                  <FiX size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Platform Selection */}
                <div>
                  <label className="block text-sm font-medium mb-2">Platform</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, platform: 'instagram' })}
                      className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                        formData.platform === 'instagram'
                          ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <FiInstagram className="text-pink-500" />
                      <span>Instagram</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, platform: 'youtube' })}
                      className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                        formData.platform === 'youtube'
                          ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <FiYoutube className="text-red-500" />
                      <span>YouTube</span>
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <label className="block text-sm font-medium mb-2">Content</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Write your post content here..."
                    rows="4"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                    required
                  />
                </div>

                {/* Media Type */}
                <div>
                  <label className="block text-sm font-medium mb-2">Media Type</label>
                  <div className="flex gap-3">
                    {['image', 'video', 'carousel'].map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, mediaType: type })}
                        className={`px-4 py-2 rounded-lg capitalize transition-all ${
                          formData.mediaType === type
                            ? 'bg-purple-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Schedule Date */}
                <div>
                  <label className="block text-sm font-medium mb-2">Schedule Date & Time</label>
                  <input
                    type="datetime-local"
                    value={formData.scheduledDate}
                    onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none"
                    required
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-xl transition-all"
                  >
                    Schedule Post
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PostModal;
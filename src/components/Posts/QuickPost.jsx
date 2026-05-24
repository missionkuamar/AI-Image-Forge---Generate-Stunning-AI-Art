import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiClock, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { SOCIAL_PLATFORMS } from '../../data/platforms';
import { useDashboard } from '../../contexts/DashboardContext';
import toast from 'react-hot-toast';

const QuickPost = ({ onSuccess }) => {
  const { addPost } = useDashboard();
  const [selectedPlatform, setSelectedPlatform] = useState('instagram');
  const [content, setContent] = useState('');
  const [postType, setPostType] = useState('publish'); // 'publish' or 'schedule'
  const [scheduleDate, setScheduleDate] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error('Please enter post content');
      return;
    }

    setIsPosting(true);

    const platform = SOCIAL_PLATFORMS.find(p => p.id === selectedPlatform);
    const postData = {
      id: `${Date.now()}-${selectedPlatform}-${Math.random()}`,
      platform: selectedPlatform,
      content: content,
      mediaType: 'text',
      scheduledDate: postType === 'schedule' && scheduleDate ? new Date(scheduleDate).toISOString() : new Date().toISOString(),
      status: postType === 'schedule' ? 'scheduled' : 'published',
      publishedAt: postType === 'publish' ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
    };

    addPost(postData);
    
    toast.success(`Post ${postType === 'publish' ? 'published' : 'scheduled'} on ${platform.name}!`);
    
    setContent('');
    setScheduleDate('');
    setIsPosting(false);
    
    if (onSuccess) onSuccess();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold gradient-text">Quick Post</h2>
        <p className="text-sm text-gray-500 mt-1">Post instantly or schedule for later</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Platform Selection */}
        <div>
          <label className="text-sm font-semibold mb-2 block">Select Platform</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {SOCIAL_PLATFORMS.slice(0, 6).map(platform => (
              <button
                key={platform.id}
                type="button"
                onClick={() => setSelectedPlatform(platform.id)}
                className={`p-2 rounded-lg text-center transition-all ${
                  selectedPlatform === platform.id
                    ? `${platform.bgColor} border border-${platform.color.split(' ')[1]} shadow-md`
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200'
                }`}
              >
                <div className="text-xl">{platform.icon}</div>
                <p className="text-xs mt-1 hidden sm:block">{platform.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind? ✨"
            rows="3"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none resize-none"
          />
          <p className="text-xs text-gray-400 mt-1 text-right">{content.length}/500</p>
        </div>

        {/* Post Type Toggle */}
        <div className="flex gap-3 p-1 bg-gray-100 dark:bg-gray-700 rounded-xl">
          <button
            type="button"
            onClick={() => setPostType('publish')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
              postType === 'publish'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            <FiSend size={16} />
            <span>Publish Now</span>
          </button>
          <button
            type="button"
            onClick={() => setPostType('schedule')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
              postType === 'schedule'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            <FiClock size={16} />
            <span>Schedule Later</span>
          </button>
        </div>

        {/* Schedule Date Picker */}
        {postType === 'schedule' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-2"
          >
            <label className="text-sm font-semibold">Schedule Date & Time</label>
            <input
              type="datetime-local"
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
              required={postType === 'schedule'}
            />
          </motion.div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPosting}
          className={`w-full py-3 rounded-xl font-semibold transition-all ${
            postType === 'publish'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-lg text-white'
              : 'bg-gradient-to-r from-orange-500 to-red-500 hover:shadow-lg text-white'
          } ${isPosting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isPosting ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Processing...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              {postType === 'publish' ? <FiSend /> : <FiClock />}
              <span>{postType === 'publish' ? 'Publish Now' : 'Schedule Post'}</span>
            </div>
          )}
        </button>
      </form>

      {/* Tips */}
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
        <div className="flex gap-2 text-xs text-blue-600 dark:text-blue-400">
          <FiAlertCircle />
          <span>Pro tip: Use hashtags to increase reach by up to 30%!</span>
        </div>
      </div>
    </motion.div>
  );
};

export default QuickPost;
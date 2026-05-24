import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlus, FiCheck, FiUpload, FiCalendar, FiClock, FiImage, FiVideo, FiFileText, FiLink, FiBarChart2 } from 'react-icons/fi';
import { useDropzone } from 'react-dropzone';
import { SOCIAL_PLATFORMS, MEDIA_TYPES } from '../../data/platforms';
import { useDashboard } from '../../contexts/DashboardContext';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const MultiPlatformPost = ({ isOpen, onClose }) => {
  const { addPost } = useDashboard();
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [mediaType, setMediaType] = useState('image');
  const [content, setContent] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [files, setFiles] = useState([]);
  const [isBulkPost, setIsBulkPost] = useState(false);
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [linkUrl, setLinkUrl] = useState('');

  const onDrop = useCallback((acceptedFiles) => {
    setFiles(prev => [...prev, ...acceptedFiles]);
    toast.success(`${acceptedFiles.length} file(s) uploaded`);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: MEDIA_TYPES.find(m => m.id === mediaType)?.acceptedFormats?.reduce((acc, format) => ({ ...acc, [format]: [] }), {}) || {}
  });

  const handlePlatformToggle = (platformId) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPlatforms.length === SOCIAL_PLATFORMS.length) {
      setSelectedPlatforms([]);
    } else {
      setSelectedPlatforms(SOCIAL_PLATFORMS.map(p => p.id));
    }
  };

  const handleAddPollOption = () => {
    setPollOptions([...pollOptions, '']);
  };

  const handleRemovePollOption = (index) => {
    setPollOptions(pollOptions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (selectedPlatforms.length === 0) {
      toast.error('Please select at least one platform');
      return;
    }
    
    if (!content.trim() && files.length === 0 && mediaType !== 'poll') {
      toast.error('Please add content or media');
      return;
    }

    if (mediaType === 'poll' && pollOptions.some(opt => !opt.trim())) {
      toast.error('Please fill all poll options');
      return;
    }

    const scheduledDateTime = scheduledDate ? new Date(scheduledDate) : new Date();
    
    // Create posts for each selected platform
    for (const platformId of selectedPlatforms) {
      const platform = SOCIAL_PLATFORMS.find(p => p.id === platformId);
      
      // Validate media type compatibility
      if (!platform.supports.includes(mediaType)) {
        toast.error(`${platform.name} does not support ${mediaType} type`);
        continue;
      }

      const postData = {
        id: `${Date.now()}-${platformId}-${Math.random()}`,
        platform: platformId,
        content: content,
        mediaType: mediaType,
        scheduledDate: scheduledDateTime.toISOString(),
        status: isBulkPost ? 'scheduled' : 'draft',
        createdAt: new Date().toISOString(),
        files: files.map(f => ({ name: f.name, size: f.size, type: f.type })),
      };

      if (mediaType === 'poll') {
        postData.poll = { options: pollOptions.filter(opt => opt.trim()) };
      }
      
      if (mediaType === 'link') {
        postData.link = linkUrl;
      }

      addPost(postData);
    }

    toast.success(`Post${selectedPlatforms.length > 1 ? 's' : ''} ${isBulkPost ? 'scheduled' : 'saved as draft'} for ${selectedPlatforms.length} platform(s)`);
    
    // Reset form
    setSelectedPlatforms([]);
    setContent('');
    setScheduledDate('');
    setFiles([]);
    setPollOptions(['', '']);
    setLinkUrl('');
    onClose();
  };

  const getMediaTypeIcon = (type) => {
    const icons = {
      text: <FiFileText />,
      image: <FiImage />,
      video: <FiVideo />,
      carousel: <FiImage />,
      story: <FiClock />,
      reel: <FiVideo />,
      poll: <FiBarChart2 />,
      link: <FiLink />
    };
    return icons[type] || <FiFileText />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <div className="glass-card max-w-6xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-6 sticky top-0 bg-inherit z-10">
                <div>
                  <h2 className="text-3xl font-bold gradient-text">Multi-Platform Post Scheduler</h2>
                  <p className="text-sm text-gray-500 mt-1">Post to multiple platforms simultaneously</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                  <FiX size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Platform Selection */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-lg font-semibold">Select Platforms ({selectedPlatforms.length}/12)</label>
                    <button
                      type="button"
                      onClick={handleSelectAll}
                      className="text-sm text-purple-500 hover:text-purple-600"
                    >
                      {selectedPlatforms.length === SOCIAL_PLATFORMS.length ? 'Deselect All' : 'Select All'}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {SOCIAL_PLATFORMS.map(platform => (
                      <motion.button
                        key={platform.id}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handlePlatformToggle(platform.id)}
                        className={`relative p-3 rounded-xl border-2 transition-all ${
                          selectedPlatforms.includes(platform.id)
                            ? `${platform.bgColor} border-${platform.color.split(' ')[1]} shadow-lg`
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">{platform.icon}</div>
                        <p className="text-xs font-medium">{platform.name}</p>
                        {selectedPlatforms.includes(platform.id) && (
                          <div className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Media Type Selection */}
                <div>
                  <label className="text-lg font-semibold mb-4 block">Content Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {MEDIA_TYPES.map(type => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setMediaType(type.id)}
                        className={`p-3 rounded-xl text-center transition-all ${
                          mediaType === type.id
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                        }`}
                      >
                        <div className="text-2xl mb-1">{type.icon}</div>
                        <p className="text-xs">{type.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content Input */}
                <div>
                  <label className="text-lg font-semibold mb-2 block">Content</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your post content here... Use {hashtag} for auto-suggest"
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">{content.length}/2200 characters</p>
                </div>

                {/* Media Upload */}
                {(mediaType === 'image' || mediaType === 'video' || mediaType === 'carousel' || mediaType === 'story' || mediaType === 'reel') && (
                  <div>
                    <label className="text-lg font-semibold mb-2 block">Media Upload</label>
                    <div
                      {...getRootProps()}
                      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                        isDragActive ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : 'border-gray-300 dark:border-gray-600'
                      }`}
                    >
                      <input {...getInputProps()} />
                      <FiUpload className="mx-auto text-4xl text-gray-400 mb-2" />
                      <p className="text-gray-600 dark:text-gray-400">
                        {isDragActive ? 'Drop files here...' : 'Drag & drop files here, or click to select'}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Supports: {MEDIA_TYPES.find(m => m.id === mediaType)?.acceptedFormats.join(', ')}
                      </p>
                    </div>
                    {files.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {files.map((file, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <span className="text-sm truncate">{file.name}</span>
                            <span className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Poll Options */}
                {mediaType === 'poll' && (
                  <div>
                    <label className="text-lg font-semibold mb-2 block">Poll Options</label>
                    {pollOptions.map((option, idx) => (
                      <div key={idx} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...pollOptions];
                            newOptions[idx] = e.target.value;
                            setPollOptions(newOptions);
                          }}
                          placeholder={`Option ${idx + 1}`}
                          className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                        />
                        {pollOptions.length > 2 && (
                          <button type="button" onClick={() => handleRemovePollOption(idx)} className="px-3 text-red-500">
                            <FiX />
                          </button>
                        )}
                      </div>
                    ))}
                    <button type="button" onClick={handleAddPollOption} className="text-sm text-purple-500 flex items-center gap-1 mt-2">
                      <FiPlus /> Add Option
                    </button>
                  </div>
                )}

                {/* Link URL */}
                {mediaType === 'link' && (
                  <div>
                    <label className="text-lg font-semibold mb-2 block">Link URL</label>
                    <input
                      type="url"
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                    />
                  </div>
                )}

                {/* Scheduling Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-lg font-semibold mb-2 block">Schedule Date</label>
                    <input
                      type="date"
                      value={scheduledDate.split('T')[0]}
                      onChange={(e) => setScheduledDate(prev => e.target.value + (prev.split('T')[1] ? 'T' + prev.split('T')[1] : ''))}
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                    />
                  </div>
                  <div>
                    <label className="text-lg font-semibold mb-2 block">Schedule Time</label>
                    <input
                      type="time"
                      value={scheduledDate.split('T')[1] || ''}
                      onChange={(e) => setScheduledDate(prev => (prev.split('T')[0] || format(new Date(), 'yyyy-MM-dd')) + 'T' + e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                    />
                  </div>
                </div>

                {/* Bulk Post Toggle */}
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl">
                  <input
                    type="checkbox"
                    id="bulkPost"
                    checked={isBulkPost}
                    onChange={(e) => setIsBulkPost(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <label htmlFor="bulkPost" className="flex-1">
                    <span className="font-semibold">Bulk Schedule Mode</span>
                    <p className="text-xs text-gray-500">Schedule to all selected platforms at once</p>
                  </label>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-3 pt-4 sticky bottom-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur p-4 -mx-6 px-6">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-2xl transition-all"
                  >
                    {isBulkPost ? 'Schedule to All Platforms' : 'Save Draft'}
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

export default MultiPlatformPost;
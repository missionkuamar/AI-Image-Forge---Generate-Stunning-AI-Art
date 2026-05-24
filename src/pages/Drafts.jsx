import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiSend, FiClock } from 'react-icons/fi';
import { useDashboard } from '../contexts/DashboardContext';
import { SOCIAL_PLATFORMS } from '../data/platforms';
import toast from 'react-hot-toast';

const Drafts = () => {
  const { state, deletePost } = useDashboard();
  const drafts = state.scheduledPosts?.filter(post => post.status === 'draft');

  const handlePublish = (post) => {
    toast.success(`Post published on ${SOCIAL_PLATFORMS.find(p => p.id === post.platform)?.name}`);
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold gradient-text">Drafts</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Continue working on your saved drafts</p>
      </div>

      {drafts?.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <FiEdit2 className="mx-auto text-4xl text-gray-400 mb-3" />
          <p className="text-gray-500">No drafts found</p>
          <p className="text-sm text-gray-400">Save posts as drafts to see them here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {drafts?.map(draft => {
            const platform = SOCIAL_PLATFORMS.find(p => p.id === draft.platform);
            return (
              <motion.div
                key={draft.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-5"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{platform?.icon}</span>
                    <span className="font-semibold">{platform?.name}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handlePublish(draft)}
                      className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 hover:bg-green-200"
                      title="Publish Now"
                    >
                      <FiSend size={16} />
                    </button>
                    <button
                      onClick={() => deletePost(draft.id)}
                      className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 hover:bg-red-200"
                      title="Delete"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-3">{draft.content}</p>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>Last edited: {new Date(draft.createdAt).toLocaleDateString()}</span>
                  <span className="px-2 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600">
                    Draft
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Drafts;
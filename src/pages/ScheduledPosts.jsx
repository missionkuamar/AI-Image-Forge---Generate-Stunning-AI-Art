import React from 'react';
import ScheduledPostsList from '../components/Posts/ScheduledPostsList';

const ScheduledPosts = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold gradient-text">Scheduled Posts</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your upcoming content</p>
      </div>
      <ScheduledPostsList />
    </div>
  );
};

export default ScheduledPosts;
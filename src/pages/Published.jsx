import React from 'react';
import PublishedPosts from '../components/Posts/PublishedPosts';

const Published = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold gradient-text">Published Posts</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Track your published content performance</p>
      </div>
      <PublishedPosts />
    </div>
  );
};

export default Published;
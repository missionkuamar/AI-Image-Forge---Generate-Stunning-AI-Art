import React from 'react';
import ActivityTimeline from '../components/Activity/ActivityTimeline';

const Activity = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold gradient-text">Activity Log</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Real-time updates from all your channels</p>
      </div>
      <ActivityTimeline full={true} />
    </div>
  );
};

export default Activity;
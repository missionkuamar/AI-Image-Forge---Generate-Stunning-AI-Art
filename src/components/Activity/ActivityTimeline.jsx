import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { FiHeart, FiUsers, FiMessageCircle, FiCalendar, FiShare2, FiEye } from 'react-icons/fi';
import { useDashboard } from '../../contexts/DashboardContext';

const ActivityTimeline = ({ full = false }) => {
  const { state } = useDashboard();
  const [filter, setFilter] = useState('all');

  const getActivityIcon = (type) => {
    switch(type) {
      case 'follower_gain': return <FiUsers className="text-green-500" />;
      case 'engagement': return <FiHeart className="text-pink-500" />;
      case 'comment': return <FiMessageCircle className="text-blue-500" />;
      case 'post_scheduled': return <FiCalendar className="text-purple-500" />;
      case 'like': return <FiHeart className="text-red-500" />;
      case 'share': return <FiShare2 className="text-yellow-500" />;
      case 'view': return <FiEye className="text-cyan-500" />;
      default: return <FiUsers />;
    }
  };

  const filteredActivities = state.activities
    ?.filter(activity => filter === 'all' || activity.type === filter)
    .slice(0, 15);

  return (
    <div className={`glass-card p-6 ${full ? 'col-span-full' : ''}`}>
      {/* ... existing header ... */}
      <div className={`space-y-3 ${!full ? 'max-h-[500px] overflow-y-auto' : ''} pr-2`}>
        {/* ... existing activities ... */}
      </div>
      {!full && (
        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-center text-gray-400">
            Showing last 15 activities • <button className="text-purple-500">View all →</button>
          </p>
        </div>
      )}
    </div>
  );
};

export default ActivityTimeline;
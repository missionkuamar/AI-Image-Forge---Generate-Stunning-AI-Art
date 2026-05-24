import React from 'react';
import FollowersChart from '../components/Dashboard/FollowersChart';
import EngagementMetrics from '../components/Dashboard/EngagementMetrics';
import { FiTrendingUp, FiBarChart2, FiPieChart } from 'react-icons/fi';

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold gradient-text">Analytics Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Deep insights into your social media performance</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FollowersChart />
        <EngagementMetrics />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <FiTrendingUp className="text-purple-500" />
            </div>
            <h3 className="font-semibold">Growth Rate</h3>
          </div>
          <p className="text-2xl font-bold text-purple-500">+28.4%</p>
          <p className="text-xs text-gray-400 mt-1">vs last month</p>
        </div>
        
        <div className="glass-card p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-pink-500/20 rounded-lg">
              <FiBarChart2 className="text-pink-500" />
            </div>
            <h3 className="font-semibold">Avg. Engagement</h3>
          </div>
          <p className="text-2xl font-bold text-pink-500">4.8%</p>
          <p className="text-xs text-gray-400 mt-1">Industry avg: 3.2%</p>
        </div>
        
        <div className="glass-card p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <FiPieChart className="text-green-500" />
            </div>
            <h3 className="font-semibold">Best Time to Post</h3>
          </div>
          <p className="text-xl font-bold text-green-500">Wednesdays, 3 PM</p>
          <p className="text-xs text-gray-400 mt-1">Peak engagement window</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
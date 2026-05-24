import React from 'react';
import StatsGrid from '../components/Dashboard/StatsGrid';
import FollowersChart from '../components/Dashboard/FollowersChart';
import EngagementMetrics from '../components/Dashboard/EngagementMetrics';
import ActivityTimeline from '../components/Activity/ActivityTimeline';
import QuickPost from '../components/Posts/QuickPost';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <StatsGrid />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <FollowersChart />
        </div>
        <div>
          <EngagementMetrics />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QuickPost />
        <ActivityTimeline />
      </div>
    </div>
  );
};

export default Dashboard;
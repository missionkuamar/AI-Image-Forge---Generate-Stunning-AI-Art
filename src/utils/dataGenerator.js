import { v4 as uuidv4 } from 'uuid';

export const generateAdvancedChartData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month, index) => ({
    month,
    instagram: Math.floor(Math.random() * 15000) + 5000 + (index * 800),
    youtube: Math.floor(Math.random() * 20000) + 8000 + (index * 1000),
    engagement: Math.floor(Math.random() * 5000) + 1000,
    reach: Math.floor(Math.random() * 100000) + 50000,
  }));
};

export const generateMockPosts = () => {
  const platforms = ['instagram', 'youtube'];
  const contents = [
    '🎉 Exciting announcement coming soon!',
    '📸 Behind the scenes of our latest project',
    '🎥 New tutorial: Master React in 2024',
    '💡 Pro tips for social media growth',
    '🚀 Launch day is finally here!',
    '✨ Weekly recap and highlights',
    '🎁 Giveaway alert! Don\'t miss out',
    '📊 Our Q4 results are impressive!'
  ];
  
  return Array.from({ length: 8 }, () => ({
    id: uuidv4(),
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    content: contents[Math.floor(Math.random() * contents.length)],
    scheduledDate: new Date(Date.now() + Math.random() * 14 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'scheduled',
    mediaType: ['image', 'video', 'carousel'][Math.floor(Math.random() * 3)],
    createdAt: new Date().toISOString(),
    hashtags: ['#socialmedia', '#growth', '#marketing'].slice(0, Math.floor(Math.random() * 3) + 1),
  }));
};

export const generateMockActivities = () => {
  const types = ['follower_gain', 'engagement', 'comment', 'post_scheduled', 'subscriber_gain', 'like', 'share', 'view'];
  const platforms = ['instagram', 'youtube'];
  
  return Array.from({ length: 25 }, () => ({
    id: uuidv4(),
    type: types[Math.floor(Math.random() * types.length)],
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    count: Math.floor(Math.random() * 1000) + 10,
    timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    message: `Activity alert: Significant engagement detected!`,
    metadata: {
      location: ['India', 'USA', 'UK', 'Canada'][Math.floor(Math.random() * 4)],
      device: ['Mobile', 'Desktop', 'Tablet'][Math.floor(Math.random() * 3)],
    }
  })).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

export const generateRealtimeStats = () => ({
  currentUsers: Math.floor(Math.random() * 500) + 100,
  liveViews: Math.floor(Math.random() * 5000) + 1000,
  recentLikes: Math.floor(Math.random() * 200) + 50,
  activeSessions: Math.floor(Math.random() * 50) + 10,
});
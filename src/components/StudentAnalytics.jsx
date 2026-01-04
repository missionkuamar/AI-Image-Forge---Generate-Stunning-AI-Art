// src/components/StudentAnalytics.jsx
import React from 'react';

const StudentAnalytics = () => {
  const stats = [
    {
      title: "Total Students",
      value: "2,847",
      change: "+12%",
      trend: "up",
      icon: "👥",
      color: "blue"
    },
    {
      title: "Active Learners",
      value: "1,923",
      change: "+8%",
      trend: "up",
      icon: "🎯",
      color: "green"
    },
    {
      title: "Completion Rate",
      value: "78%",
      change: "+5%",
      trend: "up",
      icon: "📈",
      color: "purple"
    },
    {
      title: "Avg. Score",
      value: "84%",
      change: "-2%",
      trend: "down",
      icon: "⭐",
      color: "orange"
    }
  ];

  const recentActivities = [
    {
      student: "Alice Johnson",
      course: "React Advanced",
      action: "completed",
      time: "2 min ago",
      score: 92
    },
    {
      student: "Bob Smith",
      course: "Machine Learning",
      action: "started",
      time: "15 min ago",
      score: null
    },
    {
      student: "Carol Davis",
      course: "Web Development",
      action: "submitted",
      time: "1 hour ago",
      score: 87
    },
    {
      student: "David Wilson",
      course: "Data Science",
      action: "completed",
      time: "2 hours ago",
      score: 95
    }
  ];

  const getTrendColor = (trend) => 
    trend === 'up' ? 'text-green-600' : 'text-red-600';

  const getActionColor = (action) => {
    switch(action) {
      case 'completed': return 'text-green-600 bg-green-50';
      case 'started': return 'text-blue-600 bg-blue-50';
      case 'submitted': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Student Analytics</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                <span className="text-lg">{stat.icon}</span>
              </div>
              <span className={`text-sm font-semibold ${getTrendColor(stat.trend)}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-600">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
        <div className="space-y-3">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">
                    {activity.student.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.student}</p>
                  <p className="text-xs text-gray-500">{activity.course}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActionColor(activity.action)}`}>
                  {activity.action}
                </span>
                {activity.score && (
                  <span className="text-sm font-semibold text-gray-900">
                    {activity.score}%
                  </span>
                )}
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentAnalytics;
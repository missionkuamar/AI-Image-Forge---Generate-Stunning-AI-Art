import React, { useState } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { motion } from 'framer-motion';
import { FiBarChart2, FiActivity, FiTrendingUp } from 'react-icons/fi';
import { useDashboard } from '../../contexts/DashboardContext';

const FollowersChart = () => {
  const { state } = useDashboard();
  const [chartType, setChartType] = useState('line');

  const chartTypes = [
    { id: 'line', icon: FiBarChart2, label: 'Line' },
    { id: 'area', icon: FiActivity, label: 'Area' },
    { id: 'bar', icon: FiTrendingUp, label: 'Bar' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border-none shadow-xl">
          <p className="font-bold text-gray-800 dark:text-white mb-2">{label}</p>
          {payload.map((entry, idx) => (
            <p key={idx} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (chartType) {
      case 'area':
        return (
          <AreaChart data={state.chartData}>
            <defs>
              <linearGradient id="instagramGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E1306C" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#E1306C" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="youtubeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF0000" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#FF0000" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" strokeOpacity={0.3} />
            <XAxis dataKey="month" tick={{ fill: '#6B7280' }} />
            <YAxis tick={{ fill: '#6B7280' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area type="monotone" dataKey="instagram" stroke="#E1306C" fill="url(#instagramGradient)" strokeWidth={3} name="Instagram 📸" />
            <Area type="monotone" dataKey="youtube" stroke="#FF0000" fill="url(#youtubeGradient)" strokeWidth={3} name="YouTube 🎥" />
          </AreaChart>
        );
      case 'bar':
        return (
          <BarChart data={state.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" strokeOpacity={0.3} />
            <XAxis dataKey="month" tick={{ fill: '#6B7280' }} />
            <YAxis tick={{ fill: '#6B7280' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="instagram" fill="#E1306C" radius={[8, 8, 0, 0]} name="Instagram 📸" />
            <Bar dataKey="youtube" fill="#FF0000" radius={[8, 8, 0, 0]} name="YouTube 🎥" />
          </BarChart>
        );
      default:
        return (
          <LineChart data={state.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" strokeOpacity={0.3} />
            <XAxis dataKey="month" tick={{ fill: '#6B7280' }} />
            <YAxis tick={{ fill: '#6B7280' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="instagram" stroke="#E1306C" strokeWidth={3} dot={{ fill: '#E1306C', r: 5, strokeWidth: 2 }} activeDot={{ r: 8 }} name="Instagram 📸" />
            <Line type="monotone" dataKey="youtube" stroke="#FF0000" strokeWidth={3} dot={{ fill: '#FF0000', r: 5, strokeWidth: 2 }} activeDot={{ r: 8 }} name="YouTube 🎥" />
          </LineChart>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Followers Growth Analytics</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">12-month performance tracking with advanced metrics</p>
        </div>
        <div className="flex gap-2 bg-gray-100 dark:bg-gray-700 p-1 rounded-xl">
          {chartTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setChartType(type.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                chartType === type.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <type.icon size={16} />
              <span className="text-sm font-medium hidden sm:inline">{type.label}</span>
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={400}>
        {renderChart()}
      </ResponsiveContainer>
    </motion.div>
  );
};

export default FollowersChart;
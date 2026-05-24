import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const EngagementMetrics = () => {
  const data = [
    { name: 'Instagram', value: 65, color: '#E1306C' },
    { name: 'YouTube', value: 35, color: '#FF0000' }
  ];

  const metrics = [
    { label: 'Avg. Watch Time', value: '4:32', change: '+12%', trend: 'up' },
    { label: 'Click Rate', value: '3.8%', change: '+0.5%', trend: 'up' },
    { label: 'Bounce Rate', value: '42%', change: '-5%', trend: 'down' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="glass-card p-6 h-full"
    >
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Engagement Distribution</h2>
      
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-3 mt-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-gray-50 dark:bg-gray-700/30">
            <span className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-800 dark:text-white">{metric.value}</span>
              <span className={`flex items-center text-xs ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                {metric.trend === 'up' ? <FiTrendingUp /> : <FiTrendingDown />}
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl">
        <p className="text-xs text-center text-gray-600 dark:text-gray-400">
          🚀 Your engagement rate is 32% higher than industry average
        </p>
      </div>
    </motion.div>
  );
};

export default EngagementMetrics;
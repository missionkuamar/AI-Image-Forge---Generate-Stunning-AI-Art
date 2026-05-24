import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiUsers, FiHeart, FiCalendar, FiEye } from 'react-icons/fi';
import { useDashboard } from '../../contexts/DashboardContext';

const StatsGrid = () => {
  const { state } = useDashboard();
  
  const statsCards = [
    {
      title: 'Total Followers',
      value: state.stats.totalFollowers.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: FiUsers,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Engagement Rate',
      value: `${state.stats.engagementRate}%`,
      change: '+2.3%',
      trend: 'up',
      icon: FiHeart,
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-500/10'
    },
    {
      title: 'Scheduled Posts',
      value: state.stats.scheduledCount,
      change: '+3',
      trend: 'up',
      icon: FiCalendar,
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      title: 'Total Reach',
      value: state.stats.totalReach.toLocaleString(),
      change: '+28.4%',
      trend: 'up',
      icon: FiEye,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
    >
      {statsCards.map((card, idx) => (
        <motion.div
          key={idx}
          variants={itemVariants}
          whileHover={{ y: -5, scale: 1.02 }}
          className="glass-card relative overflow-hidden group cursor-pointer"
        >
          <div className={`absolute top-0 right-0 w-32 h-32 ${card.bgColor} rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity`} />
          <div className="relative p-6">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} shadow-lg`}>
                <card.icon className="text-white text-2xl" />
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                card.trend === 'up' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-600'
              }`}>
                {card.trend === 'up' ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
                {card.change}
              </div>
            </div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{card.title}</h3>
            <p className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{card.value}</p>
            <div className="mt-3 text-xs text-gray-400">vs. last month</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StatsGrid;
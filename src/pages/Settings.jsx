import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiLock, FiUser, FiGlobe, FiMail, FiShield } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';
import toast from 'react-hot-toast';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

  const settingsSections = [
    {
      title: 'Preferences',
      icon: FiUser,
      settings: [
        { id: 'theme', label: 'Dark Mode', type: 'toggle', value: theme === 'dark', onChange: toggleTheme },
        { id: 'notifications', label: 'Push Notifications', type: 'toggle', value: notifications, onChange: () => setNotifications(!notifications) },
        { id: 'email', label: 'Email Alerts', type: 'toggle', value: emailAlerts, onChange: () => setEmailAlerts(!emailAlerts) },
      ]
    },
    {
      title: 'Account',
      icon: FiLock,
      settings: [
        { id: 'language', label: 'Language', type: 'select', value: 'English', options: ['English', 'Spanish', 'French', 'German'] },
        { id: 'timezone', label: 'Timezone', type: 'select', value: 'UTC+5:30', options: ['UTC-8', 'UTC-5', 'UTC+0', 'UTC+5:30', 'UTC+8'] },
      ]
    }
  ];

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold gradient-text">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your account preferences</p>
      </div>

      <div className="space-y-6">
        {settingsSections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <section.icon className="text-white" />
              </div>
              <h2 className="text-xl font-bold">{section.title}</h2>
            </div>

            <div className="space-y-4">
              {section.settings.map(setting => (
                <div key={setting.id} className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <div>
                    <p className="font-medium">{setting.label}</p>
                    <p className="text-xs text-gray-400">Configure your {setting.label.toLowerCase()} preferences</p>
                  </div>
                  {setting.type === 'toggle' ? (
                    <button
                      onClick={setting.onChange}
                      className={`relative w-12 h-6 rounded-full transition-all ${
                        setting.value ? 'bg-purple-500' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                        setting.value ? 'right-1' : 'left-1'
                      }`} />
                    </button>
                  ) : (
                    <select
                      value={setting.value}
                      onChange={(e) => console.log(`${setting.id}: ${e.target.value}`)}
                      className="px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                    >
                      {setting.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
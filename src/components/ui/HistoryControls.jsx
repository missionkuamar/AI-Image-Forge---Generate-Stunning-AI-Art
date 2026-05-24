// src/components/ui/HistoryControls.jsx
import React from 'react';
import { Trash2, RefreshCw } from 'lucide-react';

const HistoryControls = ({ onClearHistory }) => {
  return (
    <button
      onClick={onClearHistory}
      className="group flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-xl transition-all duration-300 text-red-400 hover:text-red-300"
    >
      <Trash2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
      <span className="text-sm font-medium">Clear History</span>
      <RefreshCw className="w-3 h-3 opacity-50" />
    </button>
  );
};

export default HistoryControls;
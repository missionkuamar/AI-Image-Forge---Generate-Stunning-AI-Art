import React from 'react';

const GlassCard = ({ children, className = '', onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`glass-effect rounded-2xl ${className} transition-all duration-300 hover:shadow-xl`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
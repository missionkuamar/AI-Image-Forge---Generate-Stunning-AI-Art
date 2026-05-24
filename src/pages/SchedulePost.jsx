import React from 'react';
import { useNavigate } from 'react-router-dom';
import MultiPlatformPost from '../components/Posts/MultiPlatformPost';

const SchedulePost = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto">
      <MultiPlatformPost 
        isOpen={true} 
        onClose={() => navigate('/scheduled')} 
        standalone={true} 
      />
    </div>
  );
};

export default SchedulePost;
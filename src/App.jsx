// src/App.jsx
import React from 'react';
import DashboardHeader from './components/DashboardHeader';
import NavigationSidebar from './components/NavigationSidebar';
import CourseProgress from './components/CourseProgress';
import StudentAnalytics from './components/StudentAnalytics';
import QuizResults from './components/QuizResults';
import SkillsProgress from './components/SkillsProgress';

function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <NavigationSidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        
        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <CourseProgress />
            <StudentAnalytics />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <QuizResults />
              <SkillsProgress />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
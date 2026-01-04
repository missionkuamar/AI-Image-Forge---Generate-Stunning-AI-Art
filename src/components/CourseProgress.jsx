// src/components/CourseProgress.jsx
import React from 'react';

const CourseProgress = () => {
  const courses = [
    {
      id: 1,
      title: "Advanced React Development",
      instructor: "Sarah Johnson",
      progress: 75,
      duration: "8 weeks",
      students: 124,
      thumbnail: "🔄",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Machine Learning Fundamentals",
      instructor: "Dr. Michael Chen",
      progress: 45,
      duration: "12 weeks",
      students: 89,
      thumbnail: "🤖",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "Full Stack Web Development",
      instructor: "Alex Rodriguez",
      progress: 90,
      duration: "10 weeks",
      students: 156,
      thumbnail: "💻",
      color: "from-green-500 to-teal-500"
    },
    {
      id: 4,
      title: "Data Science & Analytics",
      instructor: "Dr. Emily Watson",
      progress: 30,
      duration: "14 weeks",
      students: 67,
      thumbnail: "📊",
      color: "from-orange-500 to-red-500"
    }
  ];

  const ProgressBar = ({ progress, color }) => (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div 
        className={`h-2.5 rounded-full bg-gradient-to-r ${color}`}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Course Progress</h2>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          View All Courses
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${course.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                  {course.thumbnail}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{course.title}</h3>
                  <p className="text-sm text-gray-500">{course.instructor}</p>
                </div>
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {course.duration}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className="font-semibold text-gray-900">{course.progress}%</span>
              </div>
              
              <ProgressBar progress={course.progress} color={course.color} />
              
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{course.students} students enrolled</span>
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Continue Learning
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseProgress;
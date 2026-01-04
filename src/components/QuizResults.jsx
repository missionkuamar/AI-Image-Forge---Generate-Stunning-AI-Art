// src/components/QuizResults.jsx
import React, { useState } from 'react';

const QuizResults = () => {
  const [selectedQuiz, setSelectedQuiz] = useState(0);

  const quizzes = [
    {
      id: 1,
      title: "React Fundamentals Quiz",
      date: "Nov 15, 2024",
      avgScore: 78,
      participants: 145,
      questions: 20,
      duration: "30 min"
    },
    {
      id: 2,
      title: "JavaScript Advanced Concepts",
      date: "Nov 12, 2024",
      avgScore: 65,
      participants: 132,
      questions: 25,
      duration: "45 min"
    },
    {
      id: 3,
      title: "CSS & Styling Mastery",
      date: "Nov 8, 2024",
      avgScore: 82,
      participants: 118,
      questions: 15,
      duration: "25 min"
    }
  ];

  const performanceData = [
    { range: "90-100%", students: 24, color: "bg-green-500" },
    { range: "80-89%", students: 45, color: "bg-blue-500" },
    { range: "70-79%", students: 38, color: "bg-yellow-500" },
    { range: "60-69%", students: 22, color: "bg-orange-500" },
    { range: "Below 60%", students: 16, color: "bg-red-500" }
  ];

  const topPerformers = [
    { name: "Emma Wilson", score: 98, time: "22:30" },
    { name: "James Brown", score: 96, time: "25:15" },
    { name: "Sophia Lee", score: 95, time: "28:45" },
    { name: "Michael Taylor", score: 94, time: "26:20" }
  ];

  const maxStudents = Math.max(...performanceData.map(d => d.students));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Quiz Results</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Create New Quiz
        </button>
      </div>

      {/* Quiz Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {quizzes.map((quiz, index) => (
          <div
            key={quiz.id}
            className={`border rounded-lg p-4 cursor-pointer transition-all ${
              selectedQuiz === index
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedQuiz(index)}
          >
            <h3 className="font-semibold text-gray-900 mb-2">{quiz.title}</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Date: {quiz.date}</p>
              <p>Participants: {quiz.participants}</p>
              <p>Avg Score: <span className="font-semibold text-gray-900">{quiz.avgScore}%</span></p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Distribution */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Distribution</h3>
          <div className="space-y-3">
            {performanceData.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 w-20">{item.range}</span>
                <div className="flex-1">
                  <div className="relative">
                    <div 
                      className={`h-6 rounded-lg ${item.color} transition-all duration-500`}
                      style={{ width: `${(item.students / maxStudents) * 100}%` }}
                    ></div>
                    <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-white font-semibold">
                      {item.students} students
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performers</h3>
          <div className="space-y-3">
            {topPerformers.map((performer, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold ${
                    index === 0 ? 'bg-yellow-500' : 
                    index === 1 ? 'bg-gray-400' : 
                    index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    #{index + 1}
                  </div>
                  <span className="font-medium text-gray-900">{performer.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{performer.score}%</div>
                  <div className="text-xs text-gray-500">Time: {performer.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
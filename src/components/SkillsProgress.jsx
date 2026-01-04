// src/components/SkillsProgress.jsx
import React from 'react';

const SkillsProgress = () => {
  const skills = [
    {
      category: "Frontend Development",
      skills: [
        { name: "React.js", level: 85, projects: 12 },
        { name: "JavaScript", level: 92, projects: 18 },
        { name: "HTML/CSS", level: 88, projects: 15 },
        { name: "TypeScript", level: 75, projects: 8 }
      ]
    },
    {
      category: "Backend Development",
      skills: [
        { name: "Node.js", level: 80, projects: 10 },
        { name: "Python", level: 78, projects: 9 },
        { name: "Database Design", level: 82, projects: 11 },
        { name: "API Development", level: 85, projects: 13 }
      ]
    }
  ];

  const getProgressColor = (level) => {
    if (level >= 90) return 'from-green-500 to-emerald-600';
    if (level >= 80) return 'from-blue-500 to-cyan-600';
    if (level >= 70) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  const getSkillLevel = (level) => {
    if (level >= 90) return 'Expert';
    if (level >= 80) return 'Advanced';
    if (level >= 70) return 'Intermediate';
    return 'Beginner';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Skills Progress</h2>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          Download Report
        </button>
      </div>

      <div className="space-y-8">
        {skills.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{skill.name}</h4>
                      <p className="text-sm text-gray-500">{getSkillLevel(skill.level)} Level</p>
                    </div>
                    <span className="text-lg font-bold text-gray-900">{skill.level}%</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                    <div 
                      className={`h-3 rounded-full bg-gradient-to-r ${getProgressColor(skill.level)} transition-all duration-1000`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{skill.projects} projects completed</span>
                    <span>{skill.level}/100 mastery</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Overall Progress Summary */}
      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-gray-900">Overall Skill Mastery</h4>
            <p className="text-sm text-gray-600">Based on completed courses and projects</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">82%</div>
            <div className="text-sm text-gray-600">Advanced Level</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsProgress;
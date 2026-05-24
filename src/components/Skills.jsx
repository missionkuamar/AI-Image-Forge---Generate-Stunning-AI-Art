import React, { useState, useEffect } from 'react';
import { skillsData } from '../data/portfolioData';

const Skills = () => {
  const [animatedLevels, setAnimatedLevels] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => {
      const levels = {};
      skillsData.forEach(skill => {
        levels[skill.name] = skill.level;
      });
      setAnimatedLevels(levels);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Technical Arsenal
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Constantly evolving and mastering modern technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill, index) => (
            <div
              key={skill.name}
              className="glass-card p-6 hover-glow animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{skill.icon}</span>
                <h3 className="text-xl font-semibold">{skill.name}</h3>
              </div>
              
              <div className="relative">
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out relative animate-skill-pulse`}
                    style={{ width: `${animatedLevels[skill.name] || 0}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
                <div className="flex justify-between mt-2 text-sm text-gray-400">
                  <span>Proficiency</span>
                  <span>{animatedLevels[skill.name] || 0}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="glass-card p-4">
            <div className="text-3xl font-bold text-gradient">6+</div>
            <div className="text-sm text-gray-400">Years Experience</div>
          </div>
          <div className="glass-card p-4">
            <div className="text-3xl font-bold text-gradient">50+</div>
            <div className="text-sm text-gray-400">Projects Completed</div>
          </div>
          <div className="glass-card p-4">
            <div className="text-3xl font-bold text-gradient">20+</div>
            <div className="text-sm text-gray-400">Happy Clients</div>
          </div>
          <div className="glass-card p-4">
            <div className="text-3xl font-bold text-gradient">∞</div>
            <div className="text-sm text-gray-400">Coffee Cups</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
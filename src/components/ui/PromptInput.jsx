// src/components/ui/PromptInput.jsx
import React, { useState } from 'react';
import { Send, Sparkles, Loader2 } from 'lucide-react';

const PromptInput = ({ onGenerate, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt);
      setPrompt('');
    }
  };

  const examples = [
    'a mystical forest with glowing mushrooms',
    'cyberpunk city at night with neon lights',
    'watercolor painting of a mountain lake',
    'surreal dreamscape with floating islands'
  ];

  const setExample = (example) => {
    setPrompt(example);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
          <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-700 focus-within:border-purple-500 transition-all duration-300">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your imagination... (e.g., 'a serene landscape with cherry blossoms')"
              rows="3"
              className="w-full bg-transparent text-white placeholder-gray-400 px-5 py-4 resize-none focus:outline-none text-sm md:text-base rounded-2xl"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            
            <div className="flex justify-between items-center px-4 pb-3">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {examples.map((ex, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setExample(ex)}
                    className="text-xs px-2 py-1 rounded-full bg-gray-800 text-gray-300 hover:bg-gray-700 transition whitespace-nowrap"
                  >
                    {ex.length > 30 ? ex.substring(0, 27) + '...' : ex}
                  </button>
                ))}
              </div>
              
              <button
                type="submit"
                disabled={!prompt.trim() || isLoading}
                className="ml-3 px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-all duration-300 flex items-center gap-2 text-white font-medium text-sm"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
      
      <div className="text-center mt-3">
        <p className="text-xs text-gray-400">
          💡 Tip: Press <kbd className="px-1 py-0.5 bg-gray-800 rounded text-xs">Enter</kbd> to generate, <kbd className="px-1 py-0.5 bg-gray-800 rounded text-xs">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
};

export default PromptInput;
import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Icons } from '../constants';
import MindflowLogo from './MindflowLogo';

const ChoicePage: React.FC = () => {
  const navigate = useNavigate();

  const options = [
    {
      id: 'ai-quiz',
      title: 'AI Quiz',
      description: 'Generate personalized quizzes on any topic using AI.',
      icon: <Icons.BrainCircuit className="w-12 h-12 text-indigo-600" />,
      color: 'bg-indigo-50 border-indigo-100 hover:border-indigo-300',
      action: () => navigate({ to: '/setup' })
    },
    {
      id: 'career-guidance',
      title: 'Career Guidance',
      description: 'Take a comprehensive test to find your ideal career path.',
      icon: <Icons.Award className="w-12 h-12 text-purple-600" />,
      color: 'bg-purple-50 border-purple-100 hover:border-purple-300',
      action: () => navigate({ to: '/career-quiz' })
    }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-6 overflow-y-auto">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="w-20 h-20 mx-auto mb-4">
            <MindflowLogo />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Choose Your Path</h1>
          <p className="text-slate-500 text-lg">Select how you want to learn and grow today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {options.map((option, index) => (
            <button
              key={option.id}
              onClick={option.action}
              className={`flex flex-col items-center p-10 rounded-3xl border-2 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-center group animate-fade-in-up ${option.color}`}
              style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
            >
              <div className="mb-6 p-4 rounded-2xl bg-white shadow-sm group-hover:scale-110 transition-transform">
                {option.icon}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{option.title}</h2>
              <p className="text-slate-600 leading-relaxed">{option.description}</p>
              <div className="mt-8 flex items-center text-slate-900 font-bold group-hover:gap-2 transition-all">
                Get Started
                <Icons.ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <button 
            onClick={() => navigate({ to: '/' })}
            className="text-slate-400 hover:text-slate-600 font-medium flex items-center justify-center mx-auto transition-colors"
          >
            <Icons.ChevronLeft className="w-4 h-4 mr-1" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChoicePage;

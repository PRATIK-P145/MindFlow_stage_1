import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Icons } from '../constants';
import MindflowLogo from './MindflowLogo';

type Domain = 'TC' | 'BM' | 'HS' | 'CD' | 'ED' | 'MC';

interface CareerQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    domain: Domain;
  }[];
}

const DOMAIN_NAMES: Record<Domain, string> = {
  TC: 'Technical & Computational',
  BM: 'Business & Management',
  HS: 'Health & Science',
  CD: 'Creative & Design',
  ED: 'Education & Development',
  MC: 'Media & Communication'
};

const CAREER_QUESTIONS: CareerQuestion[] = [
  {
    id: 1,
    text: "Your ideal work environment is one where you have:",
    options: [
      { text: "Quiet focused spaces for deep work", domain: 'TC' },
      { text: "Strategy rooms and boardrooms for planning", domain: 'BM' },
      { text: "Care-centered facilities helping others", domain: 'HS' },
      { text: "Open creative studios for inspiration", domain: 'CD' },
      { text: "Hands-on technical workspaces and labs", domain: 'ED' },
      { text: "Team collaboration hubs and social spaces", domain: 'MC' }
    ]
  },
  {
    id: 2,
    text: "When solving complex problems, you prefer to:",
    options: [
      { text: "Take things apart to find the root source", domain: 'TC' },
      { text: "Look at the numbers and track down patterns", domain: 'BM' },
      { text: "Talk to people to understand their needs", domain: 'HS' },
      { text: "Draw out or map different possible solutions", domain: 'CD' },
      { text: "Start small and test each piece of the solution", domain: 'ED' },
      { text: "Gather feedback to find the best approach", domain: 'MC' }
    ]
  },
  {
    id: 3,
    text: "You feel most energized when you are:",
    options: [
      { text: "Working through complex code or logic", domain: 'TC' },
      { text: "Optimizing business performance and growth", domain: 'BM' },
      { text: "Improving patient or client outcomes", domain: 'HS' },
      { text: "Exploring new design concepts and aesthetics", domain: 'CD' },
      { text: "Building working solutions and systems", domain: 'ED' },
      { text: "Shaping market trends and public opinion", domain: 'MC' }
    ]
  },
  {
    id: 4,
    text: "In team settings, you naturally tend to:",
    options: [
      { text: "Identify system weaknesses and bugs", domain: 'TC' },
      { text: "Guide team priorities and strategic goals", domain: 'BM' },
      { text: "Foster collaboration and emotional support", domain: 'HS' },
      { text: "Drive the creative vision and style", domain: 'CD' },
      { text: "Design practical solutions and workflows", domain: 'ED' },
      { text: "Craft compelling stories and messages", domain: 'MC' }
    ]
  },
  {
    id: 5,
    text: "You excel most at handling:",
    options: [
      { text: "Complex technical puzzles and data", domain: 'TC' },
      { text: "Making key decisions and managing risks", domain: 'BM' },
      { text: "Addressing people's wellbeing and needs", domain: 'HS' },
      { text: "Pushing creative limits and visual boundaries", domain: 'CD' },
      { text: "Developing robust systems and structures", domain: 'ED' },
      { text: "Analyzing trend shifts and social changes", domain: 'MC' }
    ]
  },
  {
    id: 6,
    text: "Your strongest natural abilities are in:",
    options: [
      { text: "Mathematical and logical thinking", domain: 'TC' },
      { text: "Strategic planning and business analysis", domain: 'BM' },
      { text: "Understanding and empathizing with people", domain: 'HS' },
      { text: "Visual and creative expression", domain: 'CD' },
      { text: "Technical problem-solving and mechanics", domain: 'ED' },
      { text: "Communication and persuasive storytelling", domain: 'MC' }
    ]
  },
  {
    id: 7,
    text: "When analyzing information, you excel at:",
    options: [
      { text: "Finding hidden patterns in raw data", domain: 'TC' },
      { text: "Connecting market signals to ROI potential", domain: 'BM' },
      { text: "Recognizing care and behavioral patterns", domain: 'HS' },
      { text: "Visualizing user flows and experiences", domain: 'CD' },
      { text: "Detecting technical issues and bottlenecks", domain: 'ED' },
      { text: "Understanding consumer behavior signals", domain: 'MC' }
    ]
  },
  {
    id: 8,
    text: "Your preferred approach to learning new skills is:",
    options: [
      { text: "Deep technical immersion and theory", domain: 'TC' },
      { text: "Business scenario analysis and case studies", domain: 'BM' },
      { text: "Through practice and real-world scenarios", domain: 'HS' },
      { text: "By experimenting creatively and visually", domain: 'CD' },
      { text: "Studying technical documentation and manuals", domain: 'ED' },
      { text: "Industry trend research and networking", domain: 'MC' }
    ]
  },
  {
    id: 9,
    text: "In challenging situations, you typically:",
    options: [
      { text: "Troubleshoot systematically and logically", domain: 'TC' },
      { text: "Assess risks and strategic opportunities", domain: 'BM' },
      { text: "Focus on people's wellbeing and safety", domain: 'HS' },
      { text: "Try different creative or out-of-box approaches", domain: 'CD' },
      { text: "Build step-by-step practical solutions", domain: 'ED' },
      { text: "Find consensus and team alignment", domain: 'MC' }
    ]
  },
  {
    id: 10,
    text: "Your problem-solving strength lies in:",
    options: [
      { text: "Testing hypotheses and isolating issues", domain: 'TC' },
      { text: "Modeling scenarios and calculating risks", domain: 'BM' },
      { text: "Balancing patient/client and staff needs", domain: 'HS' },
      { text: "Pushing boundaries and exploring edges", domain: 'CD' },
      { text: "Designing systems and scaling processes", domain: 'ED' },
      { text: "Studying behaviors and driving actions", domain: 'MC' }
    ]
  },
  {
    id: 11,
    text: "You most enjoy learning about:",
    options: [
      { text: "How complex systems and code work", domain: 'TC' },
      { text: "What drives business success and profit", domain: 'BM' },
      { text: "Ways to improve health and wellbeing", domain: 'HS' },
      { text: "New creative techniques and tools", domain: 'CD' },
      { text: "Building better physical or digital solutions", domain: 'ED' },
      { text: "Why people make the choices they do", domain: 'MC' }
    ]
  },
  {
    id: 12,
    text: "When reading for work, you prefer:",
    options: [
      { text: "Code documentation and developer guides", domain: 'TC' },
      { text: "Financial reports and industry news", domain: 'BM' },
      { text: "Patient care studies and protocols", domain: 'HS' },
      { text: "Design portfolios and style guides", domain: 'CD' },
      { text: "System specifications and manuals", domain: 'ED' },
      { text: "Consumer data and market research", domain: 'MC' }
    ]
  },
  {
    id: 13,
    text: "You're most likely to take courses in:",
    options: [
      { text: "Software development and languages", domain: 'TC' },
      { text: "Financial modeling and administration", domain: 'BM' },
      { text: "Clinical management or healthcare", domain: 'HS' },
      { text: "User experience and design thinking", domain: 'CD' },
      { text: "Structure design and systems architecture", domain: 'ED' },
      { text: "Campaign design and digital strategy", domain: 'MC' }
    ]
  },
  {
    id: 14,
    text: "In work discussions, you focus on:",
    options: [
      { text: "System improvements and efficiencies", domain: 'TC' },
      { text: "Business opportunities and strategies", domain: 'BM' },
      { text: "User/Patient experience and outcomes", domain: 'HS' },
      { text: "Creative concepts and visual solutions", domain: 'CD' },
      { text: "Project challenges and structural approaches", domain: 'ED' },
      { text: "Audience engagement and market impact", domain: 'MC' }
    ]
  },
  {
    id: 15,
    text: "Success to you means:",
    options: [
      { text: "Finding elegant technical solutions", domain: 'TC' },
      { text: "Delivering measurable business results", domain: 'BM' },
      { text: "Improving the quality of life for others", domain: 'HS' },
      { text: "Making a lasting creative impact", domain: 'CD' },
      { text: "Building something functional that lasts", domain: 'ED' },
      { text: "Moving people to action through stories", domain: 'MC' }
    ]
  }
];

const CareerQuiz: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Domain[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (domain: Domain) => {
    const newAnswers = [...answers, domain];
    setAnswers(newAnswers);

    if (currentQuestionIndex < CAREER_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateResults = () => {
    const counts: Record<Domain, number> = {
      TC: 0, BM: 0, HS: 0, CD: 0, ED: 0, MC: 0
    };

    answers.forEach(domain => {
      counts[domain] += 1;
    });

    return Object.entries(counts).map(([domain, score]) => ({
      domain: domain as Domain,
      name: DOMAIN_NAMES[domain as Domain],
      score: score,
      percentage: (score / CAREER_QUESTIONS.length) * 100
    })).sort((a, b) => b.score - a.score);
  };

  if (showResults) {
    const results = calculateResults();
    sessionStorage.setItem('careerQuizResults', JSON.stringify(results));
    sessionStorage.setItem('careerQuizAnswers', JSON.stringify(answers));
    
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-4 overflow-y-auto">
        <div className="max-w-xl w-full bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-slate-100 animate-fade-in-up">
          <div className="text-center mb-6">
            <div className="w-12 h-12 mx-auto mb-3">
              <MindflowLogo />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Your Domain Scores</h1>
            <p className="text-slate-500 text-sm">Based on your interests, here is your career profile.</p>
          </div>

          <div className="space-y-4 mb-8">
            {results.map((result, index) => (
              <div key={result.domain} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-slate-700 text-sm">{result.name}</span>
                  <span className="text-indigo-600 font-extrabold text-sm">{result.percentage.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full transition-all duration-1000 ease-out"
                    style={{ width: `${result.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <button 
              onClick={() => navigate({ to: '/explore-domains' })}
              className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold text-base shadow-lg hover:bg-purple-700 transition-all"
            >
              Explore Domains
            </button>
            <button 
              onClick={() => navigate({ to: '/choice' })}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-base shadow-lg hover:bg-indigo-700 transition-all"
            >
              Take Another Test
            </button>
            <button 
              onClick={() => navigate({ to: '/' })}
              className="w-full py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-base hover:bg-slate-200 transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = CAREER_QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / CAREER_QUESTIONS.length) * 100;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-4 overflow-y-auto">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-end mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Question {currentQuestionIndex + 1} of {CAREER_QUESTIONS.length}</span>
            <span className="text-[10px] font-bold text-indigo-600">{progress.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-slate-100 animate-fade-in-up">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-6 leading-tight">
            {currentQuestion.text}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.domain)}
                className="w-full p-4 text-left rounded-2xl border-2 border-slate-50 hover:border-indigo-600 hover:bg-indigo-50 transition-all duration-200 group flex items-center justify-between"
              >
                <span className="text-slate-700 font-bold text-sm group-hover:text-indigo-700 transition-colors">{option.text}</span>
                <Icons.ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all flex-shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <button 
            onClick={() => navigate({ to: '/choice' })}
            className="text-slate-400 hover:text-slate-600 text-sm font-medium flex items-center justify-center mx-auto transition-colors"
          >
            <Icons.XCircle className="w-4 h-4 mr-1" />
            Cancel Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareerQuiz;

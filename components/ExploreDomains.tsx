import React, { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Icons } from '../constants';
import MindflowLogo from './MindflowLogo';
import { predictBestDomain } from '../services/geminiService';

type Domain = 'TC' | 'BM' | 'HS' | 'CD' | 'ED' | 'MC';

interface DomainResult {
  domain: Domain;
  name: string;
  score: number;
  percentage: number;
}

interface DomainQuestion {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
}

const DOMAIN_QUESTIONS: Record<Domain, DomainQuestion[]> = {
  TC: [
    { id: 1, text: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"], correctAnswer: "Hyper Text Markup Language" },
    { id: 2, text: "Which of the following is a backend language?", options: ["React", "Node.js", "CSS", "HTML"], correctAnswer: "Node.js" },
    { id: 3, text: "What is the main purpose of a database?", options: ["Styling pages", "Storing and retrieving data", "Executing code", "Routing requests"], correctAnswer: "Storing and retrieving data" },
    { id: 4, text: "What does API stand for?", options: ["Application Programming Interface", "Advanced Program Integration", "Automated Process Interface", "Application Process Integration"], correctAnswer: "Application Programming Interface" },
    { id: 5, text: "Which version control system is most widely used?", options: ["SVN", "Mercurial", "Git", "CVS"], correctAnswer: "Git" },
    { id: 6, text: "What is a 'bug' in software development?", options: ["A new feature", "An error or flaw in the code", "A type of virus", "A hardware failure"], correctAnswer: "An error or flaw in the code" },
    { id: 7, text: "What does CSS do?", options: ["Adds logic to the page", "Styles the visual layout", "Stores data", "Handles server requests"], correctAnswer: "Styles the visual layout" },
    { id: 8, text: "Which of these is a NoSQL database?", options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"], correctAnswer: "MongoDB" },
    { id: 9, text: "What is the purpose of Docker?", options: ["Writing code", "Containerizing applications", "Designing UI", "Testing networks"], correctAnswer: "Containerizing applications" },
    { id: 10, text: "What does 'deployment' mean?", options: ["Writing the first line of code", "Pushing code to a live server", "Deleting old code", "Reviewing someone else's code"], correctAnswer: "Pushing code to a live server" }
  ],
  BM: [
    { id: 1, text: "What does ROI stand for?", options: ["Return on Investment", "Rate of Interest", "Revenue over Income", "Risk of Inflation"], correctAnswer: "Return on Investment" },
    { id: 2, text: "Which of these is a key component of a SWOT analysis?", options: ["Sales", "Weaknesses", "Strategies", "Systems"], correctAnswer: "Weaknesses" },
    { id: 3, text: "What is the primary goal of marketing?", options: ["Hiring employees", "Creating brand awareness and driving sales", "Managing IT infrastructure", "Accounting"], correctAnswer: "Creating brand awareness and driving sales" },
    { id: 4, text: "What does B2B mean?", options: ["Business to Buyer", "Business to Business", "Brand to Brand", "Buyer to Buyer"], correctAnswer: "Business to Business" },
    { id: 5, text: "What is a 'target audience'?", options: ["Everyone in the world", "The specific group of consumers a product is aimed at", "The company's employees", "The competitors"], correctAnswer: "The specific group of consumers a product is aimed at" },
    { id: 6, text: "What is cash flow?", options: ["Total revenue", "Net profit", "The total amount of money being transferred into and out of a business", "Money in the bank"], correctAnswer: "The total amount of money being transferred into and out of a business" },
    { id: 7, text: "What does KPI stand for?", options: ["Key Performance Indicator", "Key Product Insight", "Known Performance Issue", "Key Process Integration"], correctAnswer: "Key Performance Indicator" },
    { id: 8, text: "What is a 'startup'?", options: ["A large corporation", "A newly emerged business venture", "A government agency", "A non-profit organization"], correctAnswer: "A newly emerged business venture" },
    { id: 9, text: "What is the purpose of human resources (HR)?", options: ["Managing finances", "Managing employee lifecycle and workplace culture", "Developing software", "Selling products"], correctAnswer: "Managing employee lifecycle and workplace culture" },
    { id: 10, text: "What is a 'monopoly'?", options: ["A market with many competitors", "A market structure where a single seller dominates", "A board game", "A type of partnership"], correctAnswer: "A market structure where a single seller dominates" }
  ],
  HS: [
    { id: 1, text: "What is the normal resting heart rate for adults?", options: ["40-60 bpm", "60-100 bpm", "100-120 bpm", "120-140 bpm"], correctAnswer: "60-100 bpm" },
    { id: 2, text: "Which organ is primarily responsible for filtering blood?", options: ["Heart", "Liver", "Kidneys", "Lungs"], correctAnswer: "Kidneys" },
    { id: 3, text: "What does CPR stand for?", options: ["Cardiopulmonary Resuscitation", "Cardiac Pulse Recovery", "Critical Patient Response", "Cardiovascular Pressure Relief"], correctAnswer: "Cardiopulmonary Resuscitation" },
    { id: 4, text: "Which vitamin is produced by the body when exposed to sunlight?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], correctAnswer: "Vitamin D" },
    { id: 5, text: "What is the largest organ in the human body?", options: ["Liver", "Brain", "Skin", "Heart"], correctAnswer: "Skin" },
    { id: 6, text: "What is the main function of red blood cells?", options: ["Fighting infection", "Carrying oxygen", "Clotting blood", "Digesting food"], correctAnswer: "Carrying oxygen" },
    { id: 7, text: "What is hypertension commonly known as?", options: ["Low blood sugar", "High blood pressure", "High cholesterol", "Low iron"], correctAnswer: "High blood pressure" },
    { id: 8, text: "Which part of the brain controls balance and coordination?", options: ["Cerebrum", "Cerebellum", "Brainstem", "Hypothalamus"], correctAnswer: "Cerebellum" },
    { id: 9, text: "What is a pathogen?", options: ["A type of white blood cell", "An organism that causes disease", "A beneficial bacteria", "A medical instrument"], correctAnswer: "An organism that causes disease" },
    { id: 10, text: "What is the purpose of a vaccine?", options: ["To cure an existing disease", "To stimulate the immune system to provide protection against a specific disease", "To relieve pain", "To reduce inflammation"], correctAnswer: "To stimulate the immune system to provide protection against a specific disease" }
  ],
  CD: [
    { id: 1, text: "What does UX stand for?", options: ["User Experience", "User Exchange", "Universal Experience", "User Execution"], correctAnswer: "User Experience" },
    { id: 2, text: "Which color model is used for digital screens?", options: ["CMYK", "RGB", "Pantone", "Grayscale"], correctAnswer: "RGB" },
    { id: 3, text: "What is 'white space' in design?", options: ["The color white", "Empty space around elements", "A mistake", "The background image"], correctAnswer: "Empty space around elements" },
    { id: 4, text: "What is typography?", options: ["The study of maps", "The art and technique of arranging type", "A type of photography", "Color theory"], correctAnswer: "The art and technique of arranging type" },
    { id: 5, text: "What is a wireframe?", options: ["A high-fidelity mockup", "A basic visual guide of a web page's structure", "A final coded website", "A 3D model"], correctAnswer: "A basic visual guide of a web page's structure" },
    { id: 6, text: "Which principle of design refers to the distribution of visual weight?", options: ["Contrast", "Alignment", "Balance", "Repetition"], correctAnswer: "Balance" },
    { id: 7, text: "What is a 'call to action' (CTA)?", options: ["A legal warning", "A prompt that encourages the user to take a specific action", "A decorative element", "A navigation menu"], correctAnswer: "A prompt that encourages the user to take a specific action" },
    { id: 8, text: "What does 'responsive design' mean?", options: ["Design that reacts to user emotions", "Design that adapts to different screen sizes and devices", "Design that loads quickly", "Design with lots of animations"], correctAnswer: "Design that adapts to different screen sizes and devices" },
    { id: 9, text: "What is a mood board?", options: ["A board for tracking tasks", "A collection of visual materials to convey a certain style or concept", "A type of drawing tablet", "A color palette generator"], correctAnswer: "A collection of visual materials to convey a certain style or concept" },
    { id: 10, text: "Which file format is best for logos and scalable graphics?", options: ["JPEG", "PNG", "SVG", "GIF"], correctAnswer: "SVG" }
  ],
  ED: [
    { id: 1, text: "What is pedagogy?", options: ["The study of children", "The method and practice of teaching", "A type of classroom", "Educational policy"], correctAnswer: "The method and practice of teaching" },
    { id: 2, text: "What is formative assessment?", options: ["A final exam", "Ongoing evaluation to monitor student learning", "A standardized test", "Grading homework"], correctAnswer: "Ongoing evaluation to monitor student learning" },
    { id: 3, text: "What does IEP stand for in special education?", options: ["Individualized Education Program", "Internal Evaluation Process", "Interactive Educational Platform", "Independent Extracurricular Project"], correctAnswer: "Individualized Education Program" },
    { id: 4, text: "What is a 'flipped classroom'?", options: ["Desks facing the back", "Students learn content at home and do activities in class", "Teaching without technology", "A chaotic environment"], correctAnswer: "Students learn content at home and do activities in class" },
    { id: 5, text: "Which learning theory emphasizes observable changes in behavior?", options: ["Constructivism", "Cognitivism", "Behaviorism", "Humanism"], correctAnswer: "Behaviorism" },
    { id: 6, text: "What is 'scaffolding' in education?", options: ["Building a school", "Providing temporary support to help a student learn a new concept", "Punishing bad behavior", "Memorization techniques"], correctAnswer: "Providing temporary support to help a student learn a new concept" },
    { id: 7, text: "What is the primary goal of differentiated instruction?", options: ["Teaching everyone exactly the same way", "Tailoring instruction to meet individual needs", "Separating students by age", "Using only technology"], correctAnswer: "Tailoring instruction to meet individual needs" },
    { id: 8, text: "What does STEM stand for?", options: ["Science, Technology, Engineering, Mathematics", "Students, Teachers, Education, Management", "Social, Technical, Environmental, Medical", "Standardized Testing Evaluation Methods"], correctAnswer: "Science, Technology, Engineering, Mathematics" },
    { id: 9, text: "What is a rubric?", options: ["A type of puzzle", "A scoring guide used to evaluate performance", "A classroom rule", "A textbook"], correctAnswer: "A scoring guide used to evaluate performance" },
    { id: 10, text: "What is intrinsic motivation?", options: ["Motivation driven by external rewards", "Motivation driven by internal satisfaction", "Motivation from peer pressure", "Lack of motivation"], correctAnswer: "Motivation driven by internal satisfaction" }
  ],
  MC: [
    { id: 1, text: "What is a press release?", options: ["A button on a machine", "An official statement sent to the media", "A type of blog post", "A social media comment"], correctAnswer: "An official statement sent to the media" },
    { id: 2, text: "What does SEO stand for?", options: ["Social Engagement Optimization", "Search Engine Optimization", "Standard Editorial Output", "Sales Enablement Operations"], correctAnswer: "Search Engine Optimization" },
    { id: 3, text: "What is 'crisis communication'?", options: ["Yelling at colleagues", "Managing public relations during a negative event", "Writing bad reviews", "Ignoring problems"], correctAnswer: "Managing public relations during a negative event" },
    { id: 4, text: "What is a 'target demographic'?", options: ["A place to shoot arrows", "The specific group of people a message is intended for", "A type of graph", "Competitors"], correctAnswer: "The specific group of people a message is intended for" },
    { id: 5, text: "What is 'clickbait'?", options: ["Fishing gear", "Content designed to attract attention and encourage clicks", "A virus", "A well-researched article"], correctAnswer: "Content designed to attract attention and encourage clicks" },
    { id: 6, text: "What is the purpose of a media pitch?", options: ["To sell advertising space", "To suggest a story idea to a journalist", "To design a logo", "To write a script"], correctAnswer: "To suggest a story idea to a journalist" },
    { id: 7, text: "What is 'brand identity'?", options: ["A company's legal name", "The visible elements of a brand (color, design, logo)", "The CEO's personality", "A secret password"], correctAnswer: "The visible elements of a brand (color, design, logo)" },
    { id: 8, text: "What is a 'call to action' (CTA) in marketing?", options: ["A legal warning", "A prompt telling the audience what to do next", "A decorative image", "A headline"], correctAnswer: "A prompt telling the audience what to do next" },
    { id: 9, text: "What is 'content marketing'?", options: ["Selling empty boxes", "Creating and sharing valuable content to attract an audience", "Only using paid ads", "Deleting old posts"], correctAnswer: "Creating and sharing valuable content to attract an audience" },
    { id: 10, text: "What does 'going viral' mean?", options: ["Getting a computer virus", "Content spreading rapidly and widely online", "Being sick", "Deleting an account"], correctAnswer: "Content spreading rapidly and widely online" }
  ]
};

const ExploreDomains: React.FC = () => {
  const navigate = useNavigate();
  const [qualifyingDomains, setQualifyingDomains] = useState<DomainResult[]>(() => {
    const storedResults = sessionStorage.getItem('careerQuizResults');
    if (storedResults) {
      const results: DomainResult[] = JSON.parse(storedResults);
      return results.filter(r => r.percentage > 20);
    }
    return [];
  });

  const [domainTestResults, setDomainTestResults] = useState<Record<string, { score: number, answers: Record<number, string> }>>(() => {
    const stored = sessionStorage.getItem('domainTestResults');
    return stored ? JSON.parse(stored) : {};
  });

  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [testCompleted, setTestCompleted] = useState(false);
  
  const [prediction, setPrediction] = useState<string | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);

  useEffect(() => {
    if (qualifyingDomains.length === 0) {
      // Redirect back if no results
      navigate({ to: '/career-quiz' });
    }
  }, [navigate, qualifyingDomains.length]);

  const handleStartTest = (domain: Domain) => {
    setSelectedDomain(domain);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setTestCompleted(false);
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = { ...answers, [currentQuestionIndex]: answer };
    setAnswers(newAnswers);
    
    if (selectedDomain && currentQuestionIndex < DOMAIN_QUESTIONS[selectedDomain].length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      let score = 0;
      if (selectedDomain) {
        Object.keys(newAnswers).forEach((qIndexStr) => {
          const qIndex = Number(qIndexStr);
          if (newAnswers[qIndex] === DOMAIN_QUESTIONS[selectedDomain][qIndex].correctAnswer) {
            score += 1;
          }
        });
        
        const newResults = {
          ...domainTestResults,
          [selectedDomain]: { score, answers: newAnswers }
        };
        setDomainTestResults(newResults);
        sessionStorage.setItem('domainTestResults', JSON.stringify(newResults));
      }
      setTestCompleted(true);
    }
  };

  const resetSelection = () => {
    setSelectedDomain(null);
    setTestCompleted(false);
  };

  const handlePredictBestDomain = async () => {
    setIsPredicting(true);
    try {
      const careerQuizAnswers = sessionStorage.getItem('careerQuizAnswers');
      const result = await predictBestDomain(
        qualifyingDomains,
        domainTestResults,
        careerQuizAnswers ? JSON.parse(careerQuizAnswers) : null
      );
      setPrediction(result);
    } catch (error) {
      console.error("Prediction error:", error);
      setPrediction("Sorry, we couldn't generate a prediction at this time.");
    } finally {
      setIsPredicting(false);
    }
  };

  if (qualifyingDomains.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">No Qualifying Domains</h2>
          <p className="text-slate-500 mb-6">You need a score of over 20% in a domain to explore it further.</p>
          <button 
            onClick={() => navigate({ to: '/career-quiz' })}
            className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
          >
            Retake Career Quiz
          </button>
        </div>
      </div>
    );
  }

  if (selectedDomain && !testCompleted) {
    const questions = DOMAIN_QUESTIONS[selectedDomain];
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    const domainName = qualifyingDomains.find(d => d.domain === selectedDomain)?.name;

    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-4 overflow-y-auto">
        <div className="max-w-2xl w-full">
          <div className="mb-6 flex items-center justify-between">
            <button 
              onClick={resetSelection}
              className="text-slate-500 hover:text-indigo-600 flex items-center transition-colors font-medium"
            >
              <Icons.ChevronLeft className="w-5 h-5 mr-1" />
              Back to Domains
            </button>
            <span className="font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full text-sm">
              {domainName} Test
            </span>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-end mb-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Question {currentQuestionIndex + 1} of {questions.length}</span>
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
                  onClick={() => handleAnswer(option)}
                  className="w-full p-4 text-left rounded-2xl border-2 border-slate-50 hover:border-indigo-600 hover:bg-indigo-50 transition-all duration-200 group flex items-center justify-between"
                >
                  <span className="text-slate-700 font-bold text-sm group-hover:text-indigo-700 transition-colors">{option}</span>
                  <div className="w-4 h-4 rounded-full border-2 border-slate-300 group-hover:border-indigo-600 flex-shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (testCompleted && selectedDomain) {
    const domainName = qualifyingDomains.find(d => d.domain === selectedDomain)?.name;
    const score = domainTestResults[selectedDomain]?.score || 0;
    const total = DOMAIN_QUESTIONS[selectedDomain].length;
    
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-4 overflow-y-auto">
        <div className="max-w-xl w-full bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center animate-fade-in-up">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icons.CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">{domainName} Test Completed!</h2>
          <p className="text-slate-500 mb-4">You have successfully completed the specific evaluation for this domain.</p>
          
          <div className="bg-indigo-50 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-bold text-slate-700 mb-2">Your Score</h3>
            <div className="text-4xl font-extrabold text-indigo-600">
              {score} <span className="text-xl text-indigo-400">/ {total}</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={resetSelection}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-base shadow-lg hover:bg-indigo-700 transition-all"
            >
              Explore Other Domains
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

  const allTestsTaken = qualifyingDomains.every(d => domainTestResults[d.domain] !== undefined);

  return (
    <div className="w-full h-full flex flex-col items-center bg-slate-50 p-6 overflow-y-auto">
      <div className="max-w-4xl w-full pt-8 pb-12">
        <div className="text-center mb-10 animate-fade-in-down">
          <div className="w-16 h-16 mx-auto mb-4">
            <MindflowLogo />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Explore Your Top Domains</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Based on your career quiz, these domains scored above 20%. Take these specific tests to dive deeper into each field.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {qualifyingDomains.map((domain, index) => {
            const hasTaken = domainTestResults[domain.domain] !== undefined;
            const score = domainTestResults[domain.domain]?.score;
            
            return (
              <div 
                key={domain.domain} 
                className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-slate-800 leading-tight">{domain.name}</h3>
                  <span className="bg-indigo-100 text-indigo-700 font-bold px-2 py-1 rounded-lg text-sm">
                    {domain.percentage.toFixed(0)}%
                  </span>
                </div>
                <p className="text-sm text-slate-500 mb-6 flex-grow">
                  {hasTaken 
                    ? "You have completed this domain's evaluation." 
                    : "Take a 10-question deep dive to evaluate your specific skills and preferences in this area."}
                </p>
                
                {hasTaken ? (
                  <div className="w-full py-3 bg-emerald-50 text-emerald-700 rounded-xl font-bold text-sm flex items-center justify-center">
                    <Icons.CheckCircle className="w-4 h-4 mr-2" />
                    Score: {score} / 10
                  </div>
                ) : (
                  <button 
                    onClick={() => handleStartTest(domain.domain)}
                    className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-indigo-600 transition-colors flex items-center justify-center group"
                  >
                    Start Test
                    <Icons.ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {allTestsTaken && (
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-indigo-100 mb-10 animate-fade-in-up">
            <div className="text-center">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4">AI Career Prediction</h2>
              <p className="text-slate-500 mb-6 max-w-xl mx-auto">
                You have completed all your qualifying domain tests! Our AI can now analyze your career quiz preferences and your domain test scores to predict the absolute best domain for you.
              </p>
              
              {!prediction ? (
                <button 
                  onClick={handlePredictBestDomain}
                  disabled={isPredicting}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-indigo-700 transition-all disabled:opacity-70 flex items-center justify-center mx-auto"
                >
                  {isPredicting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      Analyzing Data...
                    </>
                  ) : (
                    "Predict Best Domain"
                  )}
                </button>
              ) : (
                <div className="bg-indigo-50 rounded-2xl p-6 text-left border border-indigo-100">
                  <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center">
                    <span className="text-2xl mr-2">✨</span> Your AI Recommendation
                  </h3>
                  <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {prediction}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="text-center">
          <button 
            onClick={() => navigate({ to: '/career-quiz' })}
            className="text-slate-500 hover:text-indigo-600 font-medium transition-colors"
          >
            ← Back to Career Quiz Results
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExploreDomains;

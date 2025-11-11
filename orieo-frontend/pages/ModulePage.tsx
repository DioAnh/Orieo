
import React, { useState, useEffect, useContext } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { generateCareerModule } from '../services/geminiService';
// Fix: Import `CareerField` as a value for runtime usage (e.g., in `Object.values`), while importing other interfaces as types.
import { type CareerModule, CareerField, type User } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import { AuthContext } from '../App';
import { CheckCircleIcon, XCircleIcon } from '../components/Icons';

const careerFieldDisplayNames: Record<string, string> = {
  marketing: 'Marketing',
  finance: 'Tài chính',
  management: 'Quản trị',
  logistics: 'Logistics',
};

const ModulePage: React.FC = () => {
  const { field } = useParams<{ field: string }>();
  const careerField = field ? (field.charAt(0).toUpperCase() + field.slice(1)) as CareerField : null;
  
  const [module, setModule] = useState<CareerModule | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, { selected: string; isCorrect?: boolean }>>({});

  const auth = useContext(AuthContext);

  useEffect(() => {
    if (!careerField || !Object.values(CareerField).includes(careerField)) {
        return;
    }
    const fetchModule = async () => {
      try {
        setLoading(true);
        const moduleData = await generateCareerModule(careerField);
        setModule(moduleData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred.");
      } finally {
        setLoading(false);
      }
    };
    fetchModule();
  }, [careerField]);

  const handleQuizAnswer = (sectionIndex: number, selectedOption: string) => {
    if (quizAnswers[sectionIndex] || !module) return; // Already answered

    const isCorrect = module.sections[sectionIndex].quiz.correctAnswer === selectedOption;
    setQuizAnswers(prev => ({ ...prev, [sectionIndex]: { selected: selectedOption, isCorrect } }));
    
    if (isCorrect) {
        auth?.addPoints(15);
    }

    // Check if all quizzes are answered to complete the module
    const allAnswered = Object.keys(quizAnswers).length + 1 === module.sections.length;
    if (allAnswered && auth?.user && auth.updateUser && careerField) {
        const completedModules = auth.user.progress.completedModules || [];
        if (!completedModules.includes(careerField)) {
            const updatedUser: User = {
                ...auth.user,
                progress: {
                    ...auth.user.progress,
                    completedModules: [...completedModules, careerField]
                }
            };
            auth.updateUser(updatedUser);
        }
    }
  };

  if (!field || !careerFieldDisplayNames[field.toLowerCase()]) {
    return <Navigate to="/" />;
  }

  if (loading) {
    return <LoadingSpinner message={`Đang xây dựng module ${careerFieldDisplayNames[field.toLowerCase()]}...`} />;
  }

  if (error) {
    return <div className="text-center text-red-500">Error: {error}</div>;
  }
  
  if (!module) {
    return <div className="text-center">Không thể tải module.</div>;
  }
  
  const allQuizzesAnswered = Object.keys(quizAnswers).length === module.sections.length;

  return (
    <div className="max-w-3xl mx-auto py-8 animate-fadeIn">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary text-center mb-4">{module.title}</h1>
      <p className="text-xl text-primary text-center mb-10">Khám phá thế giới {careerFieldDisplayNames[field.toLowerCase()]}</p>
      
      <div className="space-y-12">
        {module.sections.map((section, index) => (
          <section key={index} className="bg-card-bg p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-primary mb-4">{section.title}</h2>
            <div className="prose prose-lg max-w-none text-text-secondary space-y-4">
              {section.content.split('\n').filter(p => p.trim() !== "").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            
            <div className="mt-8 border-t-2 border-dashed border-gray-300 pt-8">
                <h3 className="text-xl font-semibold text-text-primary mb-4">💡 Kiểm tra nhanh</h3>
                <p className="text-lg text-text-primary mb-6">{section.quiz.question}</p>
                <div className="space-y-3">
                    {section.quiz.options.map((option, optIndex) => {
                        const answerState = quizAnswers[index];
                        const isSelected = answerState?.selected === option;
                        let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-colors duration-200 ';

                        if (answerState) {
                            const isCorrectAnswer = section.quiz.correctAnswer === option;
                            if (isCorrectAnswer) {
                                buttonClass += 'bg-green-100 border-green-500 text-green-800 font-semibold';
                            } else if (isSelected) {
                                buttonClass += 'bg-red-100 border-red-500 text-red-800 font-semibold';
                            } else {
                                buttonClass += 'bg-gray-100 border-gray-300 text-gray-500';
                            }
                        } else {
                            buttonClass += 'bg-background-primary border-gray-300 hover:border-primary hover:bg-primary/10';
                        }
                        
                        return (
                            <button key={optIndex} onClick={() => handleQuizAnswer(index, option)} disabled={!!answerState} className={buttonClass}>
                               <div className="flex items-center justify-between">
                                  <span>{option}</span>
                                  {answerState && isSelected && (answerState.isCorrect ? <CheckCircleIcon className="h-6 w-6 text-green-600"/> : <XCircleIcon className="h-6 w-6 text-red-600"/>) }
                               </div>
                            </button>
                        )
                    })}
                </div>
            </div>
          </section>
        ))}
      </div>
      
      {allQuizzesAnswered && careerField && (
         <div className="mt-12 text-center bg-green-100 text-green-800 p-6 rounded-lg animate-popIn">
            <h2 className="text-2xl font-bold">Chúc mừng! Bạn đã hoàn thành module!</h2>
            <p className="mt-2">Bạn đã mở khóa thêm kiến thức về ngành {careerFieldDisplayNames[field.toLowerCase()]}.</p>
            <div className="mt-4">
                 <Link to={`/suggestions/${careerField.toLowerCase()}`} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg mr-4 transition-colors">
                    Xem gợi ý thực hành
                 </Link>
                 <Link to="/profile" className="bg-primary hover:bg-primary-focus text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Về trang hồ sơ
                 </Link>
            </div>
         </div>
      )}
    </div>
  );
};

export default ModulePage;

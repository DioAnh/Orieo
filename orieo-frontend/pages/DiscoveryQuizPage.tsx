
import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateDiscoveryQuiz } from '../services/geminiService';
import type { DiscoveryQuestion, CareerField, User } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import { AuthContext } from '../App';

const DiscoveryQuizPage: React.FC = () => {
  const [questions, setQuestions] = useState<DiscoveryQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<CareerField, number>>({
    Marketing: 0,
    Finance: 0,
    Management: 0,
    Logistics: 0,
  });

  const navigate = useNavigate();
  const auth = useContext(AuthContext);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        const quizQuestions = await generateDiscoveryQuiz();
        setQuestions(quizQuestions);
        setError(null);
      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, []);

  const handleAnswer = (field: CareerField) => {
    const newAnswers = { ...answers, [field]: answers[field] + 1 };
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = (finalAnswers: Record<CareerField, number>) => {
    const result = Object.keys(finalAnswers).reduce((a, b) =>
      finalAnswers[a as CareerField] > finalAnswers[b as CareerField] ? a : b
    ) as CareerField;

    if (auth?.user && auth.updateUser) {
        const updatedUser: User = {
            ...auth.user,
            points: auth.user.points + 20, // Award points for completing the quiz
            progress: {
                ...auth.user.progress,
                discoveryQuizCompleted: true,
                dominantField: result,
            }
        };
        auth.updateUser(updatedUser);
    }
    
    navigate('/quiz-result', { state: { result } });
  };
  
  if (loading) {
    return <LoadingSpinner message="Đang tạo bài quiz dành riêng cho bạn..." />;
  }

  if (error) {
    return (
      <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">
        <p className="font-bold">Oops! Đã có lỗi xảy ra</p>
        <p>{error}</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="text-center">Không có câu hỏi nào.</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto py-8 animate-fadeIn">
      <div className="bg-card-bg p-8 rounded-2xl shadow-lg">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold text-primary">Câu hỏi {currentQuestionIndex + 1}/{questions.length}</h2>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progressPercentage}%`, transition: 'width 0.5s ease-in-out' }}></div>
          </div>
        </div>
        
        <p className="text-2xl font-semibold text-text-primary mb-8 text-center min-h-[6rem]">{currentQuestion.question}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option.field)}
              className="p-4 bg-background-primary text-left text-text-secondary rounded-lg border-2 border-transparent hover:border-primary hover:bg-primary/10 transition-all duration-200 transform hover:scale-105"
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiscoveryQuizPage;

import React, { useState, useContext, useEffect } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import type { CareerField, User } from '../types';
import { AuthContext } from '../App';
import { Sparkles, ArrowRight } from 'lucide-react'; // Đã bỏ CheckCircleIcon vì không dùng
import LoadingSpinner from '../components/LoadingSpinner';
import { getChallengeFeedback } from '../services/geminiService'; // <- Import này đã có và SẼ ĐƯỢC DÙNG

const fieldDetails: Record<CareerField, { emoji: string; description: string; challenge: string; path: string }> = {
  Marketing: {
    emoji: '📈',
    description: 'Bạn có thiên hướng sáng tạo, thấu hiểu tâm lý khách hàng và thích tạo ra các chiến dịch thu hút. Ngành Marketing có thể là sân chơi dành cho bạn!',
    challenge: 'Hãy nghĩ ra một slogan (câu khẩu hiệu) cho một thương hiệu nước giải khát mới dành cho giới trẻ.',
    path: '/module/marketing',
  },
  Finance: {
    emoji: '💰',
    description: 'Bạn có đầu óc logic, yêu thích những con số và có khả năng phân tích tài chính. Con đường của một chuyên gia Tài chính đang chờ đón bạn.',
    challenge: 'Nếu có 10 triệu đồng, bạn sẽ đầu tư vào đâu để sinh lời an toàn nhất trong 1 năm?',
    path: '/module/finance',
  },
  Management: {
    emoji: '👥',
    description: 'Bạn có tố chất lãnh đạo, thích lập kế hoạch, tổ chức và điều phối mọi người để đạt được mục tiêu chung. Ngành Quản trị là một lựa chọn tiềm năng.',
    challenge: 'Lớp bạn muốn tổ chức một buổi dã ngoại. Hãy liệt kê 3 việc quan trọng nhất cần làm để buổi đi thành công.',
    path: '/module/management',
  },
  Logistics: {
    emoji: '🚚',
    description: 'Bạn có tư duy hệ thống, giỏi tính toán và tối ưu hóa các quy trình. Ngành Logistics và Quản lý chuỗi cung ứng đầy tiềm năng đang mở rộng.',
    challenge: 'Làm thế nào để giao một món quà từ Hà Nội vào TP.HCM nhanh nhất và tiết kiệm nhất?',
    path: '/module/logistics',
  },
};

const QuizResultPage: React.FC = () => {
  const location = useLocation();
  const auth = useContext(AuthContext);
  const [challengeInput, setChallengeInput] = useState('');
  
  const [feedback, setFeedback] = useState<string>('');
  const [isLoadingFeedback, setIsLoadingFeedback] = useState(false);
  const [challengeSubmitted, setChallengeSubmitted] = useState(false);

  const result = location.state?.result as CareerField | undefined;

  useEffect(() => {
    if (result && auth?.user && !auth.user.progress.discoveryQuizCompleted && auth.updateUser) {
      const updatedUser: User = {
        ...auth.user,
        points: auth.user.points + 20, // Cộng điểm khi hoàn thành quiz
        progress: {
          ...auth.user.progress,
          discoveryQuizCompleted: true,
          dominantField: result,
        }
      };
      auth.updateUser(updatedUser);
    }
  }, [result, auth]);


  if (!result || !fieldDetails[result]) {
    return <Navigate to="/discovery-quiz" />;
  }

  const details = fieldDetails[result];

  // --- BẮT ĐẦU THAY ĐỔI ---
  // Thay đổi logic của hàm này để GIỐNG HỆT cách DiscoveryQuizPage gọi service
  const handleChallengeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!challengeInput.trim() || isLoadingFeedback) return;

    setIsLoadingFeedback(true);
    setFeedback(""); // Xóa feedback cũ

    try {
      // BỎ fetch(), GỌI TRỰC TIẾP HÀM SERVICE ĐÃ IMPORT
      const feedbackText = await getChallengeFeedback(
        details.challenge, // Gửi câu hỏi
        challengeInput     // Gửi câu trả lời
      );

      // Không cần response.ok hay response.json() nữa
      // Logic cộng điểm giữ nguyên
      if (auth?.user && !challengeSubmitted) {
         auth?.addPoints(10); 
         setChallengeSubmitted(true);
      }
      
      setFeedback(feedbackText); // Hiển thị feedback của AI (giờ là string)

    } catch (err) {
      // Cập nhật catch block để hiển thị lỗi thực tế từ service
      if (err instanceof Error) {
        // Lỗi này sẽ là "Rất tiếc, Orieo đang bận suy nghĩ..." từ geminiService
        setFeedback(err.message); 
      } else {
        setFeedback("Oops! Orieo không thể phản hồi ngay lúc này. Vui lòng thử lại sau.");
      }
    } finally {
      setIsLoadingFeedback(false);
    }
  };
  // --- KẾT THÚC THAY ĐỔI ---


  return (
    <div className="max-w-2xl mx-auto text-center py-10 animate-fadeIn">
      <div className="bg-white p-8 rounded-2xl shadow-lg transform transition-all hover:scale-105 duration-300">
        <span className="text-6xl mb-4 inline-block">{details.emoji}</span>
        <h1 className="text-3xl font-extrabold text-primary mb-3 animate-tada">
          Thiên hướng của bạn là {result}!
        </h1>
        <p className="text-lg text-text-secondary mb-6">{details.description}</p>
        
        {/* --- Phần Thử Thách --- */}
        <div className="bg-indigo-50 p-6 rounded-lg my-6 text-left">
          <h3 className="font-bold text-primary mb-2 text-center flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5" /> 
            Thử thách siêu nhỏ
          </h3>
          <p className="text-text-primary mb-4 text-center">{details.challenge}</p>
          
          <form onSubmit={handleChallengeSubmit}>
            <textarea
              value={challengeInput}
              onChange={(e) => setChallengeInput(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition"
              rows={3}
              placeholder="Nhập ý tưởng của bạn ở đây..."
              disabled={isLoadingFeedback}
            />
            <button 
              type="submit"
              disabled={!challengeInput.trim() || isLoadingFeedback}
              className="mt-4 bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-focus disabled:bg-gray-400 transition-all duration-300 transform hover:scale-105 active:scale-95 w-full flex items-center justify-center gap-2"
            >
              {isLoadingFeedback ? (
                <LoadingSpinner size="sm" /> 
              ) : (
                <>Gửi ý tưởng {challengeSubmitted ? "" : "(+10 PTS)"}</>
              )}
            </button>
          </form>

          {/* --- Phần Phản Hồi Của AI (MỚI) --- */}
          {feedback && (
            <div className={`mt-4 p-4 rounded-lg text-left animate-fadeIn ${feedback.startsWith("Oops!") || feedback.startsWith("Rất tiếc") ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
              <h4 className="font-bold">Orieo phản hồi:</h4>
              <p className="whitespace-pre-wrap">{feedback}</p>
            </div>
          )}
        </div>
        {/* --- Hết Phần Thử Thách --- */}

        <Link
          to={details.path}
          className="w-full inline-flex items-center justify-center bg-secondary hover:bg-secondary-focus text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Khám Phá Sâu Hơn Về {result}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Link>
        <Link to="/" className="mt-4 inline-block text-primary hover:underline">
          Về trang chủ
        </Link>
      </div>
    </div>
  );
};

export default QuizResultPage;
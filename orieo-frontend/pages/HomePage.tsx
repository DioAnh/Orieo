import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';

const HomePage: React.FC = () => {
  const auth = useContext(AuthContext);

  if (!auth?.user) {
    return null; 
  }

  const { name, progress } = auth.user;
  const discoveryQuizCompleted = progress.discoveryQuizCompleted;

  return (
    <div className="text-center py-10 animate-fadeIn">
      <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary mb-4">
        Chào mừng, {name}!
      </h1>
      <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
        Sẵn sàng cho một hành trình khám phá bản thân đầy hứng khởi và thông minh để tìm ra con đường sự nghiệp phù hợp?
      </p>
      
      <div className="max-w-md mx-auto bg-card-bg rounded-2xl shadow-lg p-8 transform transition-all hover:scale-105 duration-300">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-primary mb-2">
            {discoveryQuizCompleted ? "Hành trình của bạn" : "Bắt đầu khám phá"}
          </h2>
          <p className="text-text-secondary">
            {discoveryQuizCompleted 
              ? "Bạn đã hoàn thành bài quiz đầu tiên. Hãy xem hồ sơ để tiếp tục khám phá các ngành nghề chuyên sâu!" 
              : "Làm một bài quiz ngắn để tìm ra thiên hướng nghề nghiệp của bạn trong khối ngành kinh tế."}
          </p>
        </div>
        {discoveryQuizCompleted ? (
           <Link
            to="/profile"
            className="w-full inline-block bg-gradient-to-br from-secondary to-green-600 hover:from-secondary-focus hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95"
          >
            Xem Hồ Sơ & Tiến Trình
          </Link>
        ) : (
          <Link
            to="/discovery-quiz"
            className="w-full inline-block bg-gradient-to-br from-primary to-indigo-600 hover:from-primary-focus hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95"
          >
            Làm Quiz Ngay
          </Link>
        )}
      </div>
    </div>
  );
};

export default HomePage;

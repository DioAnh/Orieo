import React, { useState, useEffect, createContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
// Chúng ta không cần RegisterPage nữa
// import RegisterPage from './pages/RegisterPage';
import DiscoveryQuizPage from './pages/DiscoveryQuizPage';
import QuizResultPage from './pages/QuizResultPage';
import ProfilePage from './pages/ProfilePage';
import ModulePage from './pages/ModulePage';
import SuggestionsPage from './pages/SuggestionsPage';
import type { User, AuthContextType } from './types';

// Context vẫn được export để các component con sử dụng
export const AuthContext = createContext<AuthContextType | null>(null);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Khi ứng dụng tải, kiểm tra xem người dùng đã đăng nhập từ trước chưa
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('orieo-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('orieo-user');
    }
    setLoading(false);
  }, []);

  // Hàm login mới: chỉ nhận tên và tạo đối tượng User mới
  const login = (name: string) => {
    const newUser: User = {
      name: name,
      points: 0,
      progress: {
        discoveryQuizCompleted: false,
      },
    };
    localStorage.setItem('orieo-user', JSON.stringify(newUser));
    setUser(newUser);
  };

  // Hàm logout không thay đổi
  const logout = () => {
    localStorage.removeItem('orieo-user');
    setUser(null);
  };
  
  // Hàm updateUser không thay đổi
  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('orieo-user', JSON.stringify(updatedUser));
  };

  // Hàm addPoints không thay đổi
  const addPoints = (points: number) => {
    if (user) {
      const updatedUser = { ...user, points: user.points + points };
      updateUser(updatedUser);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, addPoints, updateUser }}>
      <Router>
        <div className="bg-background-primary text-text-primary min-h-screen font-sans">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              {/* Trang Login là trang đầu tiên nếu chưa có user */}
              <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
              
              {/* Xóa route /register */}
              {/* <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/" />} /> */}
              
              {/* Tất cả các trang khác đều yêu cầu đăng nhập */}
              <Route path="/" element={user ? <HomePage /> : <Navigate to="/login" />} />
              <Route path="/discovery-quiz" element={user ? <DiscoveryQuizPage /> : <Navigate to="/login" />} />
              <Route path="/quiz-result" element={user ? <QuizResultPage /> : <Navigate to="/login" />} />
              <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/login" />} />
              <Route path="/module/:field" element={user ? <ModulePage /> : <Navigate to="/login" />} />
              <Route path="/suggestions/:field" element={user ? <SuggestionsPage /> : <Navigate to="/login" />} />
              
              {/* Chuyển hướng về trang chủ nếu gõ sai đường dẫn */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthContext.Provider>
  );
};

export default App;
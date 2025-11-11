import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { OrieoLogo } from '../components/OrieoLogo';

const LoginPage: React.FC = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Vui lòng nhập tên của bạn');
      return;
    }
    
    // Gọi hàm login mới chỉ với tên
    auth?.login(name.trim());
    
    // Điều hướng đến trang chủ
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-xl animate-fadeIn">
        <div className="text-center">
            <div className="inline-flex items-center justify-center gap-2">
              <OrieoLogo className="h-12 w-12 text-primary" />
              <span className="text-4xl font-bold text-primary tracking-tight">Orieo</span>
            </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Chào mừng bạn!
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Hãy nhập tên của bạn để bắt đầu
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm">
            <div>
              <label htmlFor="name" className="sr-only">Tên của bạn</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm transition duration-200"
                placeholder="Tên của bạn"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {error && <p key={error} className="text-sm text-red-600 animate-shake">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors active:scale-95"
            >
              Bắt đầu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
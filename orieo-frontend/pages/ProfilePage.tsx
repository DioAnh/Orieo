
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';
import { CareerField } from '../types';
import CircularProgressBar from '../components/CircularProgressBar';
import { MarketingBadge, FinanceBadge, ManagementBadge, LogisticsBadge } from '../components/BadgeIcons';

const fieldDetails = {
  [CareerField.Marketing]: { name: 'Marketing', icon: <MarketingBadge className="h-16 w-16" />, path: '/module/marketing' },
  [CareerField.Finance]: { name: 'Tài chính', icon: <FinanceBadge className="h-16 w-16" />, path: '/module/finance' },
  [CareerField.Management]: { name: 'Quản trị', icon: <ManagementBadge className="h-16 w-16" />, path: '/module/management' },
  [CareerField.Logistics]: { name: 'Logistics', icon: <LogisticsBadge className="h-16 w-16" />, path: '/module/logistics' },
};

const ProfilePage: React.FC = () => {
  const auth = useContext(AuthContext);

  if (!auth?.user) {
    return <div className="text-center">Vui lòng đăng nhập để xem hồ sơ.</div>;
  }

  const { user } = auth;
  const { name, points, progress } = user;
  
  const completedModules = progress.completedModules || [];
  const totalModules = Object.keys(CareerField).length;
  const progressPercentage = (completedModules.length / totalModules) * 100;

  return (
    <div className="max-w-4xl mx-auto py-8 animate-fadeIn">
      {/* User Info Header */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-card-bg p-8 rounded-2xl shadow-lg mb-10">
        <div className="flex items-center gap-6 mb-6 md:mb-0">
          <CircularProgressBar percentage={progressPercentage} />
          <div>
            <h1 className="text-4xl font-extrabold text-text-primary">{name}</h1>
            <p className="text-xl text-text-secondary">Học viên kinh tế tương lai</p>
          </div>
        </div>
        <div className="text-center">
          <p className="text-5xl font-bold text-primary animate-pulse">{points}</p>
          <p className="text-text-secondary font-semibold">Điểm kinh nghiệm</p>
        </div>
      </div>

      {/* Dominant Field Section */}
      {progress.dominantField && (
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-2">Thiên hướng nổi bật của bạn</h2>
          <p className="text-2xl font-semibold text-primary mb-4">{fieldDetails[progress.dominantField].name}</p>
          <p className="text-text-secondary max-w-xl mx-auto">
            Dựa trên bài quiz khám phá, bạn có khuynh hướng phù hợp với lĩnh vực này. Hãy bắt đầu tìm hiểu sâu hơn nhé!
          </p>
        </div>
      )}

      {/* Modules Section */}
      <div>
        <h2 className="text-3xl font-bold text-text-primary mb-6 text-center">Các Module Khám Phá</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.values(CareerField).map(field => {
            const isCompleted = completedModules.includes(field);
            const details = fieldDetails[field];
            return (
              <div key={field} className={`bg-card-bg p-6 rounded-2xl shadow-md text-center transform transition-all duration-300 hover:scale-105 ${isCompleted ? 'border-2 border-green-500' : ''}`}>
                <div className={`mx-auto mb-4 ${isCompleted ? '' : 'grayscale'}`}>
                  {details.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">{details.name}</h3>
                <p className="text-sm text-text-secondary mb-4 h-10">
                  {isCompleted ? "Đã hoàn thành!" : "Tìm hiểu về những khái niệm cốt lõi."}
                </p>
                <Link
                  to={details.path}
                  className="w-full inline-block bg-primary text-white font-semibold px-4 py-2 rounded-lg hover:bg-primary-focus transition-all"
                >
                  {isCompleted ? 'Ôn lại' : 'Bắt đầu'}
                </Link>
                {progress.dominantField === field && (
                     <Link
                        to={`/suggestions/${field.toLowerCase()}`}
                        className="mt-2 w-full inline-block bg-secondary text-white font-semibold px-4 py-2 rounded-lg hover:bg-secondary-focus transition-all"
                     >
                       Gợi ý
                     </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

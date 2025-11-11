import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { CareerField } from '../types';
import { BookOpenIcon, LightbulbIcon, ChatBubbleLeftRightIcon, BuildingOffice2Icon, ScaleIcon } from '../components/Icons';

type Suggestion = {
  // Fix: Use React.ReactElement instead of JSX.Element to avoid namespace issues.
  icon: React.ReactElement;
  title: string;
  description: string;
}

const suggestionsData: Record<CareerField, Suggestion[]> = {
  [CareerField.Marketing]: [
    {
      icon: <LightbulbIcon className="h-10 w-10 text-primary flex-shrink-0" />,
      title: 'Phân tích một quảng cáo bạn yêu thích',
      description: 'Chọn một quảng cáo trên TV hoặc YouTube. Tại sao nó lại thu hút bạn? Nó đang nhắm đến ai? Thông điệp chính là gì? Ghi lại những suy nghĩ của bạn.',
    },
    {
      icon: <BookOpenIcon className="h-10 w-10 text-secondary flex-shrink-0" />,
      title: 'Theo dõi các "Marketers" trên mạng xã hội',
      description: 'Tìm và theo dõi các chuyên gia Marketing nổi tiếng ở Việt Nam trên Facebook, LinkedIn hoặc TikTok. Quan sát cách họ xây dựng thương hiệu cá nhân và chia sẻ kiến thức.',
    },
    {
      icon: <ChatBubbleLeftRightIcon className="h-10 w-10 text-yellow-500 flex-shrink-0" />,
      title: 'Trò chuyện với người làm trong ngành',
      description: 'Nếu có cơ hội, hãy hỏi chuyện một anh/chị đang làm Marketing. Hỏi họ về công việc hàng ngày, những điều thú vị và cả những thách thức họ gặp phải.',
    },
  ],
  [CareerField.Finance]: [
    {
      icon: <ScaleIcon className="h-10 w-10 text-blue-500 flex-shrink-0" />,
      title: 'Tìm hiểu về một cổ phiếu',
      description: 'Chọn một công ty bạn biết (ví dụ: Vinamilk, FPT) và tìm hiểu về giá cổ phiếu của họ trong 1 năm qua. Thử tìm hiểu xem tại sao giá lại tăng hoặc giảm.',
    },
    {
      icon: <BookOpenIcon className="h-10 w-10 text-green-500 flex-shrink-0" />,
      title: 'Đọc tin tức tài chính',
      description: 'Dành 10 phút mỗi ngày đọc các trang tin tức kinh tế như CafeF hoặc Vietstock. Bắt đầu làm quen với các thuật ngữ như VN-Index, lạm phát, lãi suất.',
    },
    {
      icon: <ChatBubbleLeftRightIcon className="h-10 w-10 text-purple-500 flex-shrink-0" />,
      title: 'Thực hành lập ngân sách cá nhân',
      description: 'Thử ghi lại các khoản chi tiêu của bạn trong một tuần. Cuối tuần, xem lại và phân loại chúng. Đây là bước đầu tiên của quản lý tài chính!',
    },
  ],
  [CareerField.Management]: [
    {
      icon: <LightbulbIcon className="h-10 w-10 text-red-500 flex-shrink-0" />,
      title: 'Lập kế hoạch cho một dự án nhỏ',
      description: 'Lên kế hoạch cho một hoạt động của lớp hoặc nhóm bạn (ví dụ: một buổi picnic, một dự án học tập). Ai làm gì? Cần chuẩn bị những gì? Khi nào là hạn chót?',
    },
    {
      icon: <BuildingOffice2Icon className="h-10 w-10 text-indigo-500 flex-shrink-0" />,
      title: 'Nghiên cứu một nhà lãnh đạo bạn ngưỡng mộ',
      description: 'Tìm hiểu về một CEO hoặc một nhà lãnh đạo nổi tiếng (như Tim Cook, Nguyễn Thị Phương Thảo). Phong cách lãnh đạo của họ là gì? Họ đã đưa ra quyết định quan trọng nào?',
    },
    {
      icon: <ChatBubbleLeftRightIcon className="h-10 w-10 text-orange-500 flex-shrink-0" />,
      title: 'Tập giải quyết một vấn đề nhỏ',
      description: 'Khi nhóm bạn gặp một vấn đề (ví dụ: bất đồng ý kiến), hãy thử đứng ra điều phối. Lắng nghe các bên và đề xuất một giải pháp dung hòa.',
    },
  ],
  [CareerField.Logistics]: [
    {
      icon: <LightbulbIcon className="h-10 w-10 text-teal-500 flex-shrink-0" />,
      title: 'Theo dõi một đơn hàng online',
      description: 'Khi bạn đặt một món hàng online, hãy chú ý đến quá trình vận chuyển. Đơn hàng đi từ đâu? Qua những kho nào? Mất bao lâu để đến tay bạn?',
    },
    {
      icon: <BookOpenIcon className="h-10 w-10 text-cyan-500 flex-shrink-0" />,
      title: 'Khám phá chuỗi cung ứng của một sản phẩm',
      description: 'Chọn một sản phẩm đơn giản (ví dụ: một hộp sữa, một cái áo). Thử tìm hiểu xem nó được làm từ nguyên liệu gì, sản xuất ở đâu và làm thế nào để đến được cửa hàng gần nhà bạn.',
    },
    {
      icon: <BuildingOffice2Icon className="h-10 w-10 text-gray-500 flex-shrink-0" />,
      title: 'Tìm hiểu về các công ty vận chuyển',
      description: 'Tìm hiểu về các công ty lớn trong ngành như Giao Hàng Nhanh, Viettel Post, hoặc các hãng tàu biển lớn. Họ cung cấp những dịch vụ gì?',
    },
  ],
};

const careerFieldNames: Record<CareerField, string> = {
    [CareerField.Marketing]: 'Marketing',
    [CareerField.Finance]: 'Tài chính',
    [CareerField.Management]: 'Quản trị',
    [CareerField.Logistics]: 'Logistics',
}


const SuggestionsPage: React.FC = () => {
  const { field } = useParams<{ field: string }>();
  const careerField = field ? (field.charAt(0).toUpperCase() + field.slice(1)) as CareerField : null;

  if (!careerField || !suggestionsData[careerField]) {
    return <Navigate to="/" />;
  }

  const suggestions = suggestionsData[careerField];

  return (
    <div className="max-w-3xl mx-auto py-10 animate-fadeIn">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary mb-3">
          Hành động nhỏ, Khám phá lớn
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Kiến thức sẽ thật sự giá trị khi được áp dụng. Dưới đây là vài gợi ý đơn giản để bạn bắt đầu hành trình "chạm" vào ngành {careerFieldNames[careerField]} ngoài đời thực.
        </p>
      </div>

      <div className="space-y-6">
        {suggestions.map((item, index) => (
          <div key={index} className="bg-card-bg p-6 rounded-xl shadow-lg flex items-start gap-5 transform transition-all hover:scale-105 duration-300">
            <div>{item.icon}</div>
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-1">{item.title}</h3>
              <p className="text-text-secondary text-base">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Link 
            to="/profile" 
            className="bg-primary hover:bg-primary-focus text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Xem lại Hồ sơ & Tiến trình
        </Link>
      </div>
    </div>
  );
};

export default SuggestionsPage;

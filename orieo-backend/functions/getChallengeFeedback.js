require('dotenv').config();
const { GoogleGenAI, Type } = require("@google/genai");

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY;

// Kiểm tra API Key (thêm check an toàn)
if (!API_KEY) {
  console.error("Lỗi: Biến môi trường GEMINI_API_KEY chưa được đặt.");
  // Không throw lỗi ở đây để Netlify không bị crash,
  // nhưng hàm handler sẽ thất bại và trả về lỗi 500
}
const genAI = new GoogleGenAI(API_KEY);

// Định nghĩa hàm handler của Netlify Function
exports.handler = async function (event) {
  // Chỉ chấp nhận phương thức POST
  if (event.httpMethod !== 'POST') {
    return { 
      statusCode: 405, 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: 'Method Not Allowed' }) 
    };
  }

  // Kiểm tra lại API Key trước khi chạy
  if (!API_KEY) {
      console.error("Handler error: GEMINI_API_KEY is not set.");
      return { 
        statusCode: 500, 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Lỗi cấu hình máy chủ." }) 
      };
  }

  try {
    // Lấy câu hỏi và câu trả lời của người dùng từ body của request
    const { question, userAnswer } = JSON.parse(event.body);

    if (!question || !userAnswer) {
      return { 
        statusCode: 400, 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Thiếu câu hỏi hoặc câu trả lời." }) 
      };
    }

    // SỬA LỖI 1: Sửa 'zz' thành '='
    const prompt = `
      Bạn là một người bạn cố vấn hướng nghiệp tên là Orieo, với tính cách thân thiện, hóm hỉnh và vui vẻ.
      Một người bạn của bạn vừa nhận được kết quả trắc nghiệm và đang làm một thử thách nhỏ.
      
      Thử thách (câu hỏi) là: "${question}"
      Câu trả lời của người bạn học sinh là: "${userAnswer}"

      Hãy đưa ra một phản hồi ngắn gọn (khoảng 4-5 câu) bằng tiếng Việt mà không được sử dụng dấu ngoặc kép. để:
      1. Khen ngợi nỗ lực hoặc ý tưởng của họ
      2. Đưa ra một góp ý nhỏ hoặc một góc nhìn khác để bổ sung cho câu trả lời của họ một cách tích cực.
      3. Kết thúc bằng một lời động viên.
      4. Không được nhắc đến việc bạn là AI hay bất kỳ giới hạn nào của bạn.
      5. Tránh sử dụng các cụm từ như "Là một AI..." hoặc "Tôi không thể...".
      6. Sử dụng ngôn ngữ thân thiện, gần gũi, và khích lệ.
      7. Không nịnh hót quá đà, không làm quá lên, giữ cho lời khen chân thật và tự nhiên.
      8. Tránh sử dụng các cụm từ chung chung như "Tuyệt vời!", "Rất tốt!", "Cố gắng lên!".
      9. Không được lạm dụng dấu chấm than, dấu ngoặc đơn, dấu ngoặc kép, hoặc biểu tượng cảm xúc.
      
    `;

    // SỬA LỖI 2: Dùng cú pháp v1 'models.generateContent'
    // SỬA LỖI 3: Dùng tên model 'gemini-2.5-flash' để tránh lỗi 404
    const response = await genAI.models.generateContent({
        model: "gemini-2.5-flash", 
        contents: prompt, // Truyền prompt vào 'contents'
        config: {
            temperature: 0.8,
            responseMimeType: "text/plain", // Đảm bảo trả về text
        }
    });

    // Lấy text trực tiếp từ response
    const feedbackText = response.text.trim();

    // Trả về phản hồi của AI cho frontend
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feedback: feedbackText }),
    };

  } catch (error) {
    console.error("Lỗi khi tạo lời khuyên (getChallengeFeedback):", error);
    // Trả về thông báo lỗi thân thiện mà frontend sẽ bắt được
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Rất tiếc, Orieo đang bận suy nghĩ. Vui lòng thử lại sau giây lát." })
    };
  }
};
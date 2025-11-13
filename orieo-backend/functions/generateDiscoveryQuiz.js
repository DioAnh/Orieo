require('dotenv').config();
const { GoogleGenAI, Type } = require("@google/genai");

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("LỖI NGHIÊM TRỌNG: Biến môi trường GEMINI_API_KEY chưa được đặt.");
}
const genAI = new GoogleGenAI(API_KEY);

// --- HÀM MỚI: Dùng để chờ (backoff) ---
/**
 * Chờ một khoảng thời gian nhất định (tính bằng mili giây).
 * @param {number} ms - Thời gian chờ (ví dụ: 1000 = 1 giây)
 */
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// ------------------------------------

const discoveryQuizSchema = {
    type: "ARRAY",
    items: {
        type: "OBJECT",
        properties: {
            question: {
                type: "STRING",
                description: 'The quiz question text.'
            },
            options: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        text: {
                            type: "STRING",
                            description: 'The text for an answer option.'
                        },
                        field: {
                            type: "STRING",
                            enum: ['Marketing', 'Finance', 'Management', 'Logistics'],
                            description: 'The career field this option relates to.'
                        },
                    },
                    required: ['text', 'field'],
                },
            },
        },
        required: ['question', 'options'],
    },
};

exports.handler = async function (event) {
    if (event.httpMethod !== 'GET') {
        return { 
          statusCode: 405, 
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: 'Method Not Allowed' }) 
        };
    }

    // --- BẮT ĐẦU LOGIC FALLBACK VỚI BACKOFF ---

    // Chúng ta sẽ quay lại chiến lược Flash -> Pro (vì Lite có vẻ yếu)
    const primaryModel = "gemini-2.5-flash";
    const fallbackModel = "gemini-2.0-flash-lite"; 
    const backoffDelay = 1000; // Chờ 1000ms (1 giây) - THEO ĐỀ XUẤT CỦA GOOGLE

    const generationRequest = {
        contents: `Generate a 10-question multiple-choice quiz to help a Vietnamese high school student discover their inclination towards one of four economic fields: Marketing, Finance, Management, or Logistics. Each question should present a relatable scenario. Each option for a question must correspond to one of the four fields.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: discoveryQuizSchema,
            temperature: 0.7,
        },
    };

    let response;

    try {
        // --- Thử Lần 1: Model chính ---
        console.log(`Đang thử tạo quiz với model chính: ${primaryModel}`);
        response = await genAI.models.generateContent({
            model: primaryModel,
            ...generationRequest
        });
        
        console.log(`Tạo quiz thành công với model chính: ${primaryModel}`);

    } catch (primaryError) {
        // --- Thử Lần 1 Thất Bại ---
        console.warn(`Model chính (${primaryModel}) thất bại: ${primaryError.message}`);
        
        // --- ĐÂY LÀ PHẦN QUAN TRỌNG: "BACKOFF" (Chờ) ---
        console.log(`Đang chờ ${backoffDelay}ms (Exponential Backoff) trước khi thử lại...`);
        await wait(backoffDelay); 
        // ----------------------------------------------

        console.log(`Đang thử lại với model dự phòng: ${fallbackModel}`);
        
        try {
            // --- Thử Lần 2: Model dự phòng ---
            response = await genAI.models.generateContent({
                model: fallbackModel,
                ...generationRequest
            });

            console.log(`Tạo quiz thành công với model dự phòng: ${fallbackModel}`);

        } catch (fallbackError) {
            // --- Thử Lần 2 Cũng Thất Bại ---
            console.error(`Model dự phòng (${fallbackModel}) cũng thất bại:`, fallbackError);
            
            return {
                statusCode: 500,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ error: "Failed to generate quiz. Cả hai model chính và dự phòng đều thất bại." })
            };
        }
    }

    // Nếu code chạy đến đây, nghĩa là 1 trong 2 lần đã thành công.
    return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: response.text,
    };
};
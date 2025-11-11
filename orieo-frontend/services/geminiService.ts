
import { CareerField } from "../types";
import type { DiscoveryQuestion, CareerModule } from '../types';

// HOÀN TOÀN KHÔNG CHỨA API KEY HAY GoogleGenAI
// File này chỉ "gọi" API backend mà thôi

/**
 * Hàm này GỌI API BACKEND (trong /functions) để lấy quiz.
 */
export const generateDiscoveryQuiz = async (): Promise<DiscoveryQuestion[]> => {
    try {
        // Gọi đến API route của bạn trên Netlify
        // Tên file của bạn là 'generateDiscoveryQuiz.js' 
        // nên endpoint là '/.netlify/functions/generateDiscoveryQuiz'
        const response = await fetch('/.netlify/functions/generateDiscoveryQuiz'); 
        
        if (!response.ok) {
            let errorMsg = "Failed to fetch quiz";
            try {
                // Thử đọc lỗi JSON từ backend
                const errData = await response.json();
                errorMsg = errData.error || errorMsg;
            } catch (e) { 
                // Bỏ qua nếu response không phải JSON
            }
            throw new Error(errorMsg);
        }
        
        const data = await response.json();
        return data as DiscoveryQuestion[];

    } catch (error) {
        console.error("Error fetching discovery quiz:", error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error("Failed to generate quiz. Please try again.");
    }
};

/**
 * Hàm này GỌI API BACKEND (trong /functions) để lấy module.
 */
export const generateCareerModule = async (field: CareerField): Promise<CareerModule> => {
    try {
        // Giả sử bạn có file /functions/generateCareerModule.js (hoặc .ts)
        const response = await fetch('/.netlify/functions/generateCareerModule', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ field: field })
        });

        if (!response.ok) {
            let errorMsg = "Failed to fetch module";
            try {
                const errData = await response.json();
                errorMsg = errData.error || errorMsg;
            } catch (e) { /* Bỏ qua */ }
            throw new Error(errorMsg);
        }
        
        const data = await response.json();
        return data as CareerModule;

    } catch (error) {
        console.error(`Error fetching ${field} module:`, error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error(`Failed to generate ${field} learning module. Please try again.`);
    }
};

/**
 * Hàm này GỌI API BACKEND (trong /functions) để lấy feedback.
 */
export const getChallengeFeedback = async (question: string, userAnswer: string): Promise<string> => {
    try {
        // Giả sử bạn có file /functions/getChallengeFeedback.js (hoặc .ts)
        const response = await fetch('/.netlify/functions/getChallengeFeedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: question, userAnswer: userAnswer })
        });

        if (!response.ok) {
            let errorMsg = "Failed to get feedback";
             try {
                const errData = await response.json();
                // Lỗi từ backend 'functions' của bạn (ví dụ: "Orieo đang bận...")
                errorMsg = errData.error || errorMsg;
            } catch (e) { /* Bỏ qua */ }
            throw new Error(errorMsg);
        }
        
        const data = await response.json();
        // Backend (trong functions) sẽ trả về { feedback: "..." }
        return data.feedback; 

    } catch (error) {
        console.error("Error fetching challenge feedback:", error);
        // Ném ra thông báo lỗi thân thiện mà backend trả về
        if (error instanceof Error) {
            throw error; 
        }
        throw new Error("Rất tiếc, Orieo đang bận suy nghĩ. Vui lòng thử lại sau giây lát.");
    }
};
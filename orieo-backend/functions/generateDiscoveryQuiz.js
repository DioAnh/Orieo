require('dotenv').config();
const { GoogleGenAI, Type } = require("@google/genai");

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenAI(API_KEY);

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
        return { statusCode: 405, body: 'Method Not Allowed' };
    }
    try {
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash", // Sử dụng model mới hơn và ổn định hơn
            contents: `Generate a 10-question multiple-choice quiz to help a Vietnamese high school student discover their inclination towards one of four economic fields: Marketing, Finance, Management, or Logistics. Each question should present a relatable scenario. Each option for a question must correspond to one of the four fields.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: discoveryQuizSchema,
                temperature: 0.7,
            },
        });

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: response.text,
        };
    } catch (error) {
        console.error("Error generating discovery quiz:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to generate quiz. Please try again." })
        };
    }
};
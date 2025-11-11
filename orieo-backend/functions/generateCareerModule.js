require('dotenv').config();
const { GoogleGenAI, Type } = require("@google/genai");

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenAI(API_KEY);

const careerModuleSchema = {
    type: "OBJECT",
    properties: {
        title: {
            type: "STRING",
            description: 'The main title of the learning module.'
        },
        sections: {
            type: "ARRAY",
            items: {
                type: "OBJECT",
                properties: {
                    title: {
                        type: "STRING",
                        description: 'Title of the module section.'
                    },
                    content: {
                        type: "STRING",
                        description: 'The educational content for the section, in 2-3 paragraphs, formatted with newlines.'
                    },
                    quiz: {
                        type: "OBJECT",
                        properties: {
                            question: {
                                type: "STRING",
                                description: 'The quiz question for this section.'
                            },
                            options: {
                                type: "ARRAY",
                                items: {
                                    type: "STRING"
                                },
                                description: 'An array of 3 possible answers.'
                            },
                            correctAnswer: {
                                type: "STRING",
                                description: 'The correct answer from the options array.'
                            },
                        },
                        required: ['question', 'options', 'correctAnswer']
                    },
                },
                required: ['title', 'content', 'quiz']
            },
        },
    },
    required: ['title', 'sections']
};

exports.handler = async function (event) {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }
    try {
        const { field } = JSON.parse(event.body); // Lấy field từ body của request
        if (!field) {
            return { statusCode: 400, body: JSON.stringify({ error: "Field is required." }) };
        }

        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Create a deep-dive learning module for the field of ${field}, aimed at a Vietnamese high school student...`, // Sao chép prompt đầy đủ của bạn vào đây
            config: {
                responseMimeType: "application/json",
                responseSchema: careerModuleSchema,
                temperature: 0.5
            },
        });

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: response.text,
        };
    } catch (error) {
        console.error(`Error generating module:`, error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to generate learning module. Please try again." })
        };
    }
};
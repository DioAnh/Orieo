
// Fix: Define and export all necessary types for the application.
export enum CareerField {
    Marketing = 'Marketing',
    Finance = 'Finance',
    Management = 'Management',
    Logistics = 'Logistics',
}
  
export interface User {
    name: string;
    email: string;
    points: number;
    progress: {
        discoveryQuizCompleted: boolean;
        dominantField?: CareerField;
        completedModules?: CareerField[];
    };
}

export interface QuizOption {
    text: string;
    field: CareerField;
}

export interface DiscoveryQuestion {
    question: string;
    options: QuizOption[];
}

export interface ModuleQuiz {
    question: string;
    options: string[];
    correctAnswer: string;
}
  
export interface ModuleSection {
    title: string;
    content: string;
    quiz: ModuleQuiz;
}
  
export interface CareerModule {
    title: string;
    sections: ModuleSection[];
}
  
export interface AuthContextType {
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
    addPoints: (points: number) => void;
    updateUser: (updatedUser: User) => void;
}

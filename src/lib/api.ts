import { Tutor } from './types';

// Mock initial data
let mockTutors: Tutor[] = [
    { id: '1', name: 'Alice Chen', skill: 'React Development', category: 'Tech', contactLink: 'https://linkedin.com', createdAt: new Date().toISOString() },
    { id: '2', name: 'Bob Smith', skill: 'Classical Guitar', category: 'Music', contactLink: 'https://wa.me/123', createdAt: new Date().toISOString() },
    { id: '3', name: 'Charlie Day', skill: 'UI/UX Design with Figma', category: 'Design', contactLink: 'mailto:charlie@example.com', createdAt: new Date().toISOString() },
    { id: '4', name: 'Diana Prince', skill: 'Calculus & Physics', category: 'Academics', contactLink: 'https://linkedin.com', createdAt: new Date().toISOString() },
    { id: '5', name: 'Ethan Hunt', skill: 'Cybersecurity', category: 'Tech', contactLink: 'https://github.com', createdAt: new Date().toISOString() },
];

export const getTutors = async (skill?: string): Promise<Tutor[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!skill || skill === 'All') {
        return mockTutors;
    }

    const search = skill.toLowerCase();
    return mockTutors.filter(t =>
        t.skill.toLowerCase().includes(search) ||
        t.category.toLowerCase().includes(search) ||
        t.category === skill
    );
};

export const addTutor = async (tutor: Omit<Tutor, 'id' | 'createdAt'>): Promise<Tutor> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    const newTutor: Tutor = {
        ...tutor,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
    };

    mockTutors = [newTutor, ...mockTutors];
    return newTutor;
};

export interface Tutor {
    id: string;
    name: string;
    skill: string;
    category: string;
    contactLink: string;
    createdAt: string;
}

export type SkillCategory = 'All' | 'Tech' | 'Music' | 'Design' | 'Academics';

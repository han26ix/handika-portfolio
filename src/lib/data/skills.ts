export interface SkillCategory {
	id: string;
	title: string;
	description: string;
	items: string[];
}

export const skillCategories: SkillCategory[] = [
	{
		id: 'frontend',
		title: 'Frontend Development',
		description: 'Crafting fast, accessible, and detail-oriented user interfaces.',
		items: ['JavaScript', 'TypeScript', 'React', 'Svelte', 'Next.js', 'Tailwind CSS']
	},
	{
		id: 'backend',
		title: 'Backend Development',
		description: 'Designing reliable APIs, services, and data-driven server systems.',
		items: ['Node.js', 'Express.js', 'Hono', 'Bun', 'Python', 'FastAPI']
	},
	{
		id: 'data-ai',
		title: 'Data Science & AI',
		description: 'Turning raw datasets into interpretable models and practical insights.',
		items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Matplotlib', 'Seaborn', 'SHAP']
	},
	{
		id: 'tools',
		title: 'Tools & Infrastructure',
		description: 'Streamlining development workflows, storage, and deployment.',
		items: ['Git', 'GitHub', 'Docker', 'PostgreSQL', 'MongoDB', 'Supabase', 'Linux', 'Vercel']
	}
];

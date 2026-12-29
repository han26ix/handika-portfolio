export interface Project {
	id: string;
	title: string;
	category: string;
	description: string;
	technologies: string[];
	visualType: 'credit-ai' | 'portfolio';
	/** Replace with actual repository URL */
	githubUrl: string;
	/** Replace with actual live deployment URL */
	liveUrl: string;
	isPlaceholderLinks: boolean;
}

export const projects: Project[] = [
	{
		id: 'smart-credit-ai',
		title: 'Smart Credit AI',
		category: 'Machine Learning / AI',
		description:
			'An intelligent credit eligibility classification system using machine learning models to evaluate loan applications and estimate credit risk.',
		technologies: ['Python', 'Scikit-learn', 'XGBoost', 'FastAPI', 'Next.js'],
		visualType: 'credit-ai',
		githubUrl: 'https://github.com/your-username/smart-credit-ai',
		liveUrl: 'https://smart-credit-ai.example.com',
		isPlaceholderLinks: true
	},
	{
		id: 'personal-portfolio',
		title: 'Personal Portfolio',
		category: 'Web Development',
		description:
			'A personal digital space showcasing software engineering, technical experiments, and creative development.',
		technologies: ['Svelte', 'TypeScript', 'Tailwind CSS', 'Bun'],
		visualType: 'portfolio',
		githubUrl: 'https://github.com/han26ix/handika-portfolio',
		liveUrl: 'https://handika.example.com',
		isPlaceholderLinks: false
	}
];

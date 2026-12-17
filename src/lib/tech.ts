const LABELS: Record<string, string> = {
	typescript: 'TypeScript',
	javascript: 'JavaScript',
	reactjs: 'React',
	'react.js': 'React',
	tailwindcss: 'Tailwind CSS',
	'tailwind css': 'Tailwind CSS',
	nextjs: 'Next.js',
	'next.js': 'Next.js',
	vuejs: 'Vue',
	'vue.js': 'Vue',
	gatsbyjs: 'Gatsby',
	'node.js': 'Node.js',
	nodejs: 'Node.js',
	postgresql: 'PostgreSQL',
	restapi: 'REST API',
	'rest api': 'REST API',
};

export function normalizeTech(name: string): string {
	return LABELS[name.trim().toLowerCase()] ?? name.trim();
}

export function normalizeTechList(list?: string[] | null): string[] {
	if (!list?.length) return [];
	return [...new Set(list.map(normalizeTech).filter(Boolean))];
}

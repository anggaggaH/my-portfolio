import { ProjectsClient } from '@/components/Projects.client';
import { getProjects } from '@/hooks/sanity/projectQueries';

export const metadata = {
	title: 'Projects — Case Studies',
	description:
		'Case studies by Angga Hermawan — fullstack products, automation, and client work with React, Next.js, and TypeScript.',
	keywords: ['Case Studies', 'Fullstack Developer', 'Product Builder', 'React', 'Next.js', 'TypeScript', 'Automation', 'Angga Hermawan'],
	alternates: { canonical: '/projects' },
	openGraph: {
		title: 'Projects — Case Studies | Angga Hermawan',
		description:
			'Case studies by Angga Hermawan — fullstack products, automation, and client work with React, Next.js, and TypeScript.',
		url: 'https://anggahermawan.com/projects',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Projects — Case Studies | Angga Hermawan',
		description:
			'Case studies by Angga Hermawan — fullstack products, automation, and client work with React, Next.js, and TypeScript.',
	},
};

export default async function ProjectsPage() {
	const projects = await getProjects({
		sort: 'desc',
	});

	return <ProjectsClient projects={projects} />;
}

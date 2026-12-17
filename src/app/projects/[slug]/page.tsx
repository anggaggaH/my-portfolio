import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetailClientPage from './page.client';
import { getProject } from '@/hooks/sanity/projectQuery';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const project = await getProject({ slug });

	if (!project) return { title: 'Project Not Found' };

	const description = project.overview || `Case study: ${project.title} by Angga Hermawan.`;
	const image = project.mainImage?.asset?.url;
	return {
		// Root template appends "| Angga Hermawan" — keep this title bare to avoid duplication.
		title: `${project.title} — Case Study`,
		description,
		alternates: { canonical: `/projects/${slug}` },
		openGraph: {
			title: `${project.title} — Case Study | Angga Hermawan`,
			description,
			url: `https://anggahermawan.com/projects/${slug}`,
			type: 'article',
			images: image ? [{ url: image, alt: project.title }] : undefined,
		},
		twitter: {
			card: 'summary_large_image',
			title: `${project.title} — Case Study | Angga Hermawan`,
			description,
			images: image ? [image] : undefined,
		},
	};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const project = await getProject({ slug });

	if (!project) {
		notFound();
	}

	return <ProjectDetailClientPage project={project} />;
}

import type { MetadataRoute } from 'next';
import { getProjects } from '@/hooks/sanity/projectQueries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const base = 'https://anggahermawan.com';
	const staticRoutes: MetadataRoute.Sitemap = [
		{ url: base, changeFrequency: 'monthly', priority: 1 },
		{ url: `${base}/projects`, changeFrequency: 'monthly', priority: 0.8 },
	];
	try {
		const projects = await getProjects({ sort: 'desc' });
		return [
			...staticRoutes,
			...projects
				.filter((p) => p.slug?.current)
				.map((p) => ({
					url: `${base}/projects/${p.slug.current}`,
					lastModified: p.date ? new Date(p.date) : undefined,
					changeFrequency: 'yearly' as const,
					priority: 0.6,
				})),
		];
	} catch {
		return staticRoutes;
	}
}

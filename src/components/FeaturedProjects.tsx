import { getProjects } from '@/hooks/sanity/projectQueries';
import type { Project } from '@/types/project';
import { FeaturedProjectsClient } from './FeaturedProjects.client';

export async function FeaturedProjects({ projects }: { projects?: Project[] } = {}) {
	const list =
		projects ??
		(await getProjects({
			favoriteOnly: true,
			limit: 4,
			sort: 'desc',
		}));

	return <FeaturedProjectsClient projects={list} />;
}

import { client } from '@/lib/sanity';
import { sanityConfigured } from '@/sanity/env';
import { Project } from '@/types/project';

export async function getProjects({
	favoriteOnly,
	limit,
	sort = 'desc',
}: {
	favoriteOnly?: boolean;
	limit?: number;
	sort?: 'asc' | 'desc';
} = {}): Promise<Project[]> {
	if (!sanityConfigured) return [];
	const conditions = [`_type == "project"`];
	if (favoriteOnly) conditions.push(`favorite == true`);

	const query = `*[${conditions.join(' && ')}] | order(date ${sort})${limit ? `[0...${limit}]` : ''} {
    _id,
    title,
    slug,
    overview,
    problem,
    result,
    technologies,
    features,
    location,
    date,
    projectLink,
    githubLink,
    mainImage{
      asset->{
        url,
        metadata {
          dimensions
        }
      }
    }
  }`;

	try {
		return await client.fetch(
			query,
			{},
			{
				cache: 'force-cache',
				next: { tags: ['projects'] },
			}
		);
	} catch (error) {
		console.error('Failed to fetch projects from Sanity', error);
		return [];
	}
}

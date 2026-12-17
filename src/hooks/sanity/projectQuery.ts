import { client } from '@/lib/sanity';
import { sanityConfigured } from '@/sanity/env';
import { Project } from '@/types/project';

export async function getProject({
	slug,
}: {
	slug?: string;
} = {}): Promise<Project | null> {
	if (!sanityConfigured || !slug) return null;
	const query = `*[_type == "project" && slug.current == $slug][0]{
        _id, title, slug, overview, problem, solution, technologies, features, result,
        location, date, projectLink, githubLink,
        mainImage{asset->{url}},
        gallery[]{asset->{url}}
      }`;

	try {
		return await client.fetch(
			query,
			{ slug },
			{
				cache: 'force-cache',
				next: { tags: [`project-${slug}`] },
			}
		);
	} catch (error) {
		console.error('Failed to fetch project from Sanity', error);
		return null;
	}
}

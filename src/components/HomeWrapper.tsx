import { HomeHero } from '@/components/HomeHero';
import { SkillsSection } from '@/components/SkillsSection';
import { AboutSection } from '@/components/AboutSection';
import { CareerTimeline } from '@/components/CareerTimeline';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { ProductsSection } from '@/components/ProductsSection';
import { GetInTouchSection } from '@/components/GetInTouchSection';
// import { CertificatesSection } from '@/components/CertificatesSection';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import ScrollManager from './ui/ScrollManager';
import { getProjects } from '@/hooks/sanity/projectQueries';

export default async function HomeWrapper() {
	// One fetch feeds both the hero stack and the featured reel.
	const projects = await getProjects({ favoriteOnly: true, limit: 4, sort: 'desc' });

	return (
		<main id='main-content' className='relative flex flex-col'>
			<ScrollManager />
			<HomeHero projects={projects} />
			<SectionWrapper>
				<ProductsSection />
			</SectionWrapper>
			<SectionWrapper background='ink'>
				<FeaturedProjects projects={projects} />
			</SectionWrapper>
			<SectionWrapper>
				<AboutSection />
			</SectionWrapper>
			<SectionWrapper>
				<SkillsSection />
			</SectionWrapper>
			<SectionWrapper>
				<CareerTimeline />
			</SectionWrapper>
			<SectionWrapper>
				<GetInTouchSection />
			</SectionWrapper>
		</main>
	);
}

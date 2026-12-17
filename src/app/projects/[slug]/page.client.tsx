'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { ArrowUpRight, Github } from 'lucide-react';

import PageWrapper from '@/components/ui/PageWrapper';
import { ProjectHero } from '@/components/ui/Card/ProjectHero';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { Project } from '@/types/project';
import { normalizeTechList } from '@/lib/tech';

export default function ProjectDetailClientPage({ project }: { project: Project }) {
	const [lightboxIndex, setLightboxIndex] = useState(-1);
	const technologies = normalizeTechList(project.technologies);
	const meta = [project.date?.slice(0, 4), project.location].filter(Boolean).join(' · ');
	const gallery = (project.gallery ?? []).filter((img) => img?.asset?.url);

	return (
		<PageWrapper>
			<main id='main-content'>
				<ProjectHero title={project.title} imageUrl={project.mainImage?.asset?.url} />

				<div className='max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20 grid lg:grid-cols-[14rem_1fr] gap-10 lg:gap-16'>
					<aside className='lg:sticky lg:top-24 lg:self-start space-y-8'>
						{meta && (
							<div>
								<h2 className='text-sm font-medium text-slate mb-2'>Project</h2>
								<p className='font-medium'>{meta}</p>
							</div>
						)}
						{technologies.length > 0 && (
							<div>
								<h2 className='text-sm font-medium text-slate mb-3'>Technologies Used</h2>
								<ul className='flex flex-wrap lg:flex-col gap-2 lg:gap-1.5'>
									{technologies.map((tech) => (
										<li key={tech} className='text-sm border border-line rounded px-2.5 py-1 lg:border-0 lg:px-0 lg:py-0 lg:text-base lg:font-medium'>
											{tech}
										</li>
									))}
								</ul>
							</div>
						)}
						{(project.projectLink || project.githubLink) && (
							<div className='flex flex-col items-start gap-2'>
								{project.projectLink && (
									<a
										href={project.projectLink}
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex min-h-11 items-center gap-1.5 rounded-md bg-cobalt px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-deep'
									>
										Visit live site
										<ArrowUpRight className='h-4 w-4' aria-hidden />
									</a>
								)}
								{project.githubLink && (
									<a
										href={project.githubLink}
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink'
									>
										<Github className='h-4 w-4' aria-hidden />
										View source
									</a>
								)}
							</div>
						)}
					</aside>

					<div className='flex flex-col gap-14 min-w-0'>
						{project.overview && (
							<SectionBlock title='Overview'>
								<p>{project.overview}</p>
							</SectionBlock>
						)}
						{project.problem && (
							<SectionBlock title='Problem'>
								<p>{project.problem}</p>
							</SectionBlock>
						)}
						{project.solution && (
							<SectionBlock title='Solution'>
								<p>{project.solution}</p>
							</SectionBlock>
						)}
						{project.features?.length > 0 && (
							<SectionBlock title='Key Features'>
								<ul className='list-disc space-y-2 pl-6'>
									{project.features.map((feature) => (
										<li key={feature}>{feature}</li>
									))}
								</ul>
							</SectionBlock>
						)}
						{project.result && (
							<section aria-labelledby='result-title' className='rounded-xl bg-cobalt-soft p-6 md:p-8'>
								<h2 id='result-title' className='text-sm font-semibold text-cobalt-deep mb-3'>
									Result
								</h2>
								<p className='font-serif text-xl md:text-2xl leading-snug text-ink max-w-[52ch]'>{project.result}</p>
							</section>
						)}

						{gallery.length > 0 && (
							<SectionBlock title='Gallery'>
								<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-2'>
									{gallery.map((img: { asset: { url: string | StaticImport } }, idx: number) => (
										<button
											key={idx}
											type='button'
											onClick={() => setLightboxIndex(idx)}
											aria-label={`Open gallery image ${idx + 1} for ${project.title}`}
											className='overflow-hidden rounded-lg ring-1 ring-line hover:ring-2 hover:ring-cobalt transition-all duration-300 hover:-translate-y-1 cursor-zoom-in bg-surface'
										>
											<Image
												src={img.asset.url}
												alt={`${project.title} screenshot ${idx + 1}`}
												width={500}
												height={300}
												className='object-cover w-full h-auto transition-transform duration-700 ease-out hover:scale-[1.03] motion-reduce:transform-none'
											/>
										</button>
									))}
								</div>
								<Lightbox
									open={lightboxIndex >= 0}
									index={lightboxIndex}
									close={() => setLightboxIndex(-1)}
									slides={gallery.map((img: { asset: { url: string } }, idx: number) => ({
										src: img.asset.url,
										alt: `${project.title} screenshot ${idx + 1}`,
									}))}
								/>
							</SectionBlock>
						)}

						<div className='border-t border-line pt-8'>
							<Link href='/projects' className='inline-flex min-h-11 items-center text-sm font-semibold text-cobalt underline decoration-cobalt/40 underline-offset-4 hover:decoration-cobalt'>
								← Back to all projects
							</Link>
						</div>
					</div>
				</div>
			</main>
		</PageWrapper>
	);
}

function SectionBlock({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<section className='space-y-4'>
			<h2 className='text-3xl font-semibold tracking-tight'>{title}</h2>
			<div className='font-serif text-xl leading-relaxed text-ink/90 max-w-[62ch]'>{children}</div>
		</section>
	);
}

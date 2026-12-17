'use client';

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import Head from 'next/head';

import PageWrapper from '@/components/ui/PageWrapper';
// import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { ProjectHero } from '@/components/ui/Card/ProjectHero';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { Project } from '@/types/project';

export default function ProjectDetailClientPage({ project }: { project: Project }) {
	const [lightboxIndex, setLightboxIndex] = useState(-1); // -1 means closed

	// if (isLoading) return <LoadingSpinner />;
	if (!project) return notFound();

	return (
		<>
			<Head>
				<meta name='keywords' content={project.technologies?.join(', ') || 'portfolio, project, web developer'} />
			</Head>
			<PageWrapper>
				{/* Hero */}
				<ProjectHero title={project.title} imageUrl={project.mainImage.asset.url} />
				{/* <div className='relative w-full h-[50vh] rounded-xl overflow-hidden mb-8'>
					<Image src={project.mainImage.asset.url} alt={project.title} fill priority className='object-contain' />
					<div className='absolute inset-0 bg-black/50 flex items-center justify-center px-4 text-center'>
						<h1 className='text-white text-4xl md:text-5xl font-bold'>{project.title}</h1>
					</div>
				</div> */}

				{/* Content */}
				<div className='max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 grid lg:grid-cols-[14rem_1fr] gap-10 lg:gap-16'>
					<aside className='lg:sticky lg:top-24 lg:self-start'>
						<h2 className='text-sm font-medium text-slate mb-3'>Technologies Used</h2>
						<ul className='flex flex-wrap lg:flex-col gap-2 lg:gap-1.5'>
							{project.technologies?.map((tech: string) => (
								<li key={tech} className='text-sm border border-line rounded px-2.5 py-1 lg:border-0 lg:px-0 lg:py-0 lg:text-base lg:font-medium'>
									{tech}
								</li>
							))}
						</ul>
					</aside>

					<div className='flex flex-col gap-14 min-w-0'>
						{project.result && (
							<section aria-labelledby='result-title' className='rounded-xl bg-cobalt-soft p-6 md:p-8'>
								<h2 id='result-title' className='text-sm font-semibold text-cobalt-deep mb-3'>
									Result
								</h2>
								<p className='font-serif text-xl md:text-2xl leading-snug text-ink max-w-[52ch]'>{project.result}</p>
							</section>
						)}
						<SectionBlock title='Overview'>
							<p>{project.overview}</p>
						</SectionBlock>
						<SectionBlock title='Problem'>
							<p>{project.problem}</p>
						</SectionBlock>
						<SectionBlock title='Solution'>
							<p>{project.solution}</p>
						</SectionBlock>

						{project.gallery?.length > 0 && (
							<SectionBlock title='Gallery'>
								<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-2'>
									{project.gallery.map((img: { asset: { url: string | StaticImport } }, idx: number) => (
										<button
											key={idx}
											type='button'
											onClick={() => setLightboxIndex(idx)}
											aria-label={`Open gallery image ${idx + 1}`}
											className='overflow-hidden rounded-lg ring-1 ring-line hover:ring-2 hover:ring-cobalt transition-shadow cursor-zoom-in bg-surface'
										>
											<Image
												src={img.asset.url}
												alt={`Gallery image ${idx + 1}`}
												width={500}
												height={300}
												className='object-cover w-full h-auto'
											/>
										</button>
									))}
								</div>

								{/* Lightbox */}
								<Lightbox
									open={lightboxIndex >= 0}
									index={lightboxIndex}
									close={() => setLightboxIndex(-1)}
									slides={project.gallery.map((img: { asset: { url: string }; alt: string }) => ({
										src: img.asset.url,
										alt: img.alt || '',
									}))}
								/>
							</SectionBlock>
						)}
					</div>
				</div>
			</PageWrapper>
		</>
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

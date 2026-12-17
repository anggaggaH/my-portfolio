'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Project } from '@/types/project';
import { cn } from '@/lib/utils';
import { normalizeTechList } from '@/lib/tech';
import { Reveal } from '@/components/ui/Reveal';

function meta(project: Project) {
	return [project.date?.slice(0, 4), project.location].filter(Boolean).join(', ');
}

function Excerpt({ project }: { project: Project }) {
	const text = [project.overview, project.problem, project.result].filter(Boolean).join(' ');
	return <p className='font-serif text-lg leading-relaxed text-white/90 line-clamp-4 max-w-[52ch]'>{text}</p>;
}

function TechTags({ tech }: { tech?: string[] }) {
	if (!tech?.length) return null;
	return (
		<ul className='flex flex-wrap gap-2'>
			{normalizeTechList(tech).slice(0, 5).map((item) => (
				<li key={item} className='text-xs text-white/85 border border-white/30 rounded px-2 py-1'>
					{item}
				</li>
			))}
		</ul>
	);
}

/** Browser-style frame. Screenshots are top-aligned so the page header stays visible when cropped. */
function Frame({ project, priority, className }: { project: Project; priority?: boolean; className?: string }) {
	const url = project.mainImage?.asset?.url;
	const [failed, setFailed] = useState(false);
	return (
		<div className={cn('group rounded-xl bg-white/10 ring-1 ring-white/20 p-2 transition-all duration-500', className)}>
			<div className='relative aspect-[16/10] rounded-lg overflow-hidden bg-surface'>
				{url && !failed ? (
					<Image src={url} alt={project.title} fill sizes='(max-width: 768px) 100vw, 640px' priority={priority} onError={() => setFailed(true)} className='object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none' />
				) : (
					<div className='absolute inset-0 grid place-items-center bg-gradient-to-br from-cobalt-soft to-mist p-6 text-center' aria-hidden>
						<span className='font-semibold text-cobalt-deep'>{project.title}</span>
					</div>
				)}
			</div>
		</div>
	);
}

function CaseLink({ project }: { project: Project }) {
	return (
		<span className='inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-white/40 underline-offset-4 group-hover:decoration-white'>
			View case study
			<ArrowUpRight className='w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' aria-hidden />
			<span className='sr-only'>: {project.title}</span>
		</span>
	);
}

function MobileCard({ project, index }: { project: Project; index: number }) {
	return (
		<article id={`reel-m-${project._id}`} className='scroll-mt-24'>
			<Link href={`/projects/${project.slug.current}`} className='group block space-y-5'>
				<Frame project={project} priority={index === 0} />
				<div className='space-y-3'>
					<p className='text-sm text-white/85'>{meta(project)}</p>
					<h3 className='text-2xl font-semibold tracking-tight'>{project.title}</h3>
					<Excerpt project={project} />
					<TechTags tech={project.technologies} />
					<CaseLink project={project} />
				</div>
			</Link>
		</article>
	);
}

function ReelPanel({ project, index, active, onInView }: { project: Project; index: number; active: boolean; onInView: (i: number) => void }) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && onInView(index), {
			threshold: 0.4,
			rootMargin: '-25% 0px -25% 0px',
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, [index, onInView]);

	return (
		<div ref={ref} id={`reel-d-${project._id}`} className='min-h-[48vh] flex flex-col justify-center py-8'>
			<Link
				href={`/projects/${project.slug.current}`}
				className={cn('group block space-y-4 transition-all duration-500 motion-reduce:transform-none', active ? 'opacity-100 translate-x-0' : 'opacity-50 translate-x-3 hover:opacity-100 hover:translate-x-0 focus-visible:opacity-100 focus-visible:translate-x-0')}
			>
				<p className='text-sm text-white/85'>{meta(project)}</p>
				<h3 className='text-3xl lg:text-4xl font-semibold tracking-tight'>{project.title}</h3>
				<Excerpt project={project} />
				<TechTags tech={project.technologies} />
				<CaseLink project={project} />
			</Link>
		</div>
	);
}

export function FeaturedProjectsClient({ projects }: { projects: Project[] }) {
	const [activeIndex, setActiveIndex] = useState(0);
	const list = projects?.slice(0, 4) ?? [];
	const handleInView = useCallback((i: number) => setActiveIndex(i), []);

	if (!list.length) return null;

	return (
		<section id='featured-projects' aria-labelledby='featured-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>Selected Work</p>
				<div>
					<Reveal><h2 id='featured-title' className='section-title'>
						Featured Projects
					</h2>
					<p className='mt-4 font-serif text-lg text-white/90 max-w-[52ch]'>A few recent builds — case studies with problem, solution, and results.</p></Reveal>
				</div>
			</div>

			<div className='md:hidden mt-12 space-y-14'>
				{list.map((project, i) => (
					<Reveal key={project._id}><MobileCard project={project} index={i} /></Reveal>
				))}
			</div>

			<div className='hidden md:block mt-14'>
				<div className='grid grid-cols-[1.5fr_1fr] gap-10 lg:gap-14'>
					<div className='sticky top-24 self-start h-[calc(100vh-8rem)] flex flex-col justify-center'>
						<div className='relative w-full' aria-hidden>
							{list.map((project, i) => (
								<Frame
									key={project._id}
									project={project}
									priority={i === 0}
									className={cn('transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none', i === 0 ? 'relative' : 'absolute inset-x-0 top-0', i === activeIndex ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.97] translate-y-4 pointer-events-none')}
								/>
							))}
						</div>
						<div className='mt-6 flex gap-2' aria-label='Featured projects'>
							{list.map((project, i) => (
								<button key={project._id} type='button' aria-label={`Show ${project.title}`} aria-current={i === activeIndex || undefined}
									onClick={() => document.getElementById(`reel-d-${project._id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
									className='group/dot grid h-11 min-h-11 place-items-center px-1'><span className={cn('block h-2 rounded-full transition-all duration-500', i === activeIndex ? 'w-10 bg-white' : 'w-2 bg-white/35 group-hover/dot:bg-white/70')} /></button>
							))}
						</div>
					</div>
					<div>
						{list.map((project, i) => (
							<ReelPanel key={project._id} project={project} index={i} active={i === activeIndex} onInView={handleInView} />
						))}
					</div>
				</div>
			</div>

			<div className='mt-14'>
				<Button href='/projects' variant='inverse'>
					View All Projects
				</Button>
			</div>
		</section>
	);
}

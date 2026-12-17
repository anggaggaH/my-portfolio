'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValue, useSpring, type MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { Project } from '@/types/project';
import PageWrapper from '@/components/ui/PageWrapper';
import { Button } from '@/components/ui/button';
import { projectsPageContent } from '@/content/home';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { normalizeTechList } from '@/lib/tech';
import { Reveal } from '@/components/ui/Reveal';
import { easeOut } from '@/lib/motion';

const PREVIEW_W = 288;
const PREVIEW_H = 180;
const PREVIEW_OFFSET = 32;
const PREVIEW_PAD = 16;

function projectYear(date?: string) {
	return date ? date.slice(0, 4) : null;
}

function excerpt(project: Project, max = 140) {
	const text = project.overview?.trim();
	if (!text) return null;
	return text.length > max ? `${text.slice(0, max).trim()}…` : text;
}

function TechTags({ tech, limit = 3 }: { tech?: string[]; limit?: number }) {
	if (!tech?.length) return null;
	return (
		<ul className='flex flex-wrap gap-2'>
			{normalizeTechList(tech).slice(0, limit).map((item) => (
				<li key={item} className='text-xs text-slate border border-line rounded px-2 py-1'>
					{item}
				</li>
			))}
		</ul>
	);
}

/** Thumbnail with graceful fallback: broken/missing Sanity assets show a
 *  titled placeholder instead of a broken-image icon or blank box. */
function ProjectThumb({ project, sizes, className = '' }: { project: Project; sizes: string; className?: string }) {
	const url = project.mainImage?.asset?.url;
	const [failed, setFailed] = useState(false);
	const [loaded, setLoaded] = useState(false);
	if (!url || failed) {
		return (
			<div className='absolute inset-0 grid place-items-center bg-gradient-to-br from-cobalt-soft to-mist p-4 text-center' aria-hidden>
				<span className='text-sm font-semibold text-cobalt-deep'>{project.title}</span>
			</div>
		);
	}
	return (
		<Image
			src={url}
			alt=''
			fill
			sizes={sizes}
			onError={() => setFailed(true)}
			onLoad={() => setLoaded(true)}
			className={`object-cover object-top transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
		/>
	);
}

function PageHeader({ count }: { count: number }) {
	return (
		<header className='mb-8 md:mb-10'>
			<Reveal y={36}><h1 className='text-6xl md:text-8xl font-bold tracking-tighter leading-[0.95]'>{projectsPageContent.headline}</h1></Reveal>
			<p className='mt-6 font-serif text-xl text-slate max-w-[44ch]'>
				{projectsPageContent.support}
				{count > 0 && (
					<span className='block mt-1 text-base'>
						{count} {count === 1 ? 'case study' : 'case studies'}
					</span>
				)}
			</p>
		</header>
	);
}

function MobileProjectCard({ project }: { project: Project }) {
	const year = projectYear(project.date);
	const text = excerpt(project, 160);
	const meta = [year, project.location].filter(Boolean).join(', ');

	return (
		<motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease: easeOut }}>
			<Link href={`/projects/${project.slug.current}`} className='card-lift group block rounded-xl border border-line bg-surface overflow-hidden'>
				<div className='relative aspect-[16/10] bg-mist'>
					<ProjectThumb project={project} sizes='100vw' className='transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none' />
				</div>
				<div className='p-5 space-y-3'>
					<p className='text-sm text-slate'>{meta}</p>
					<h2 className='text-xl font-semibold tracking-tight group-hover:text-cobalt transition-colors'>{project.title}</h2>
					{text && <p className='font-serif text-base text-ink/85 leading-relaxed'>{text}</p>}
					<TechTags tech={project.technologies} limit={4} />
					<span className='inline-flex items-center gap-1 text-sm font-semibold text-cobalt'>
						View case study <ArrowUpRight className='w-4 h-4' aria-hidden />
					</span>
				</div>
			</Link>
		</motion.article>
	);
}

function HoverPreview({ project, x, y, reducedMotion }: { project: Project; x: MotionValue<number>; y: MotionValue<number>; reducedMotion: boolean }) {
	const url = project.mainImage?.asset?.url;
	const [loaded, setLoaded] = useState(false);
	const [failed, setFailed] = useState(false);
	if (!url || failed) return null;

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: loaded ? 1 : 0 }}
			exit={{ opacity: 0 }}
			transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
			className='pointer-events-none fixed left-0 top-0 z-40 hidden md:block [&_*]:pointer-events-none'
			style={{ x, y, width: PREVIEW_W }}
			aria-hidden='true'
		>
			<div className='pointer-events-none relative overflow-hidden rounded-lg bg-mist shadow-xl ring-1 ring-line' style={{ height: PREVIEW_H }}>
				<Image src={url} alt='' fill sizes='288px' onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className='pointer-events-none object-cover object-top' />
			</div>
		</motion.div>
	);
}

function DesktopProjectRow({ project, year, onHover }: { project: Project; year: string | null; onHover: (project: Project | null) => void }) {
	const text = excerpt(project, 110);

	return (
		<motion.li layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: easeOut }} className='grid grid-cols-[6rem_1fr] gap-8'>
			{/* Year shows once per group: it encodes the date order instead of numbering rows. */}
			<p className='text-sm text-slate tabular-nums pt-7'>{year}</p>
			<Link
				href={`/projects/${project.slug.current}`}
				onMouseEnter={() => onHover(project)}
				onMouseLeave={() => onHover(null)}
				onFocus={() => onHover(project)}
				onBlur={() => onHover(null)}
				onClick={() => onHover(null)}
				className='group relative z-10 cursor-pointer grid grid-cols-[10rem_1fr_auto] items-start gap-6 border-t border-line py-6 transition-all duration-300 hover:border-ink hover:pl-3 motion-reduce:transform-none'
			>
				<div className='relative aspect-[16/10] overflow-hidden rounded-lg bg-mist ring-1 ring-line'>
					<ProjectThumb project={project} sizes='160px' className='transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none' />
				</div>
				<div className='min-w-0 space-y-2'>
					<h2 className='text-2xl font-semibold tracking-tight group-hover:text-cobalt transition-colors'>{project.title}</h2>
					{text && <p className='font-serif text-base text-slate leading-relaxed line-clamp-1'>{text}</p>}
					<TechTags tech={project.technologies} />
				</div>
				<div className='flex flex-col items-end gap-2 text-sm text-slate shrink-0 pt-1'>
					{project.location && <span>{project.location}</span>}
					<ArrowUpRight className='w-5 h-5 text-cobalt opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100' aria-hidden />
				</div>
			</Link>
		</motion.li>
	);
}

export function ProjectsClient({ projects }: { projects: Project[] }) {
	const reducedMotion = usePrefersReducedMotion();
	const pathname = usePathname();
	const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
	// The preview only appears once a real pointer position is known, so a
	// restored (Back / bfcache) page never flashes it at the top-left corner.
	const hasPointerPosition = useRef(false);

	// Start fully off-screen: (0, 0) would render a clipped preview in the
	// top-left corner before the first mousemove.
	const mouseX = useMotionValue(-PREVIEW_W - PREVIEW_PAD);
	const mouseY = useMotionValue(-PREVIEW_H - PREVIEW_PAD);
	const springX = useSpring(mouseX, { stiffness: 300, damping: 32, mass: 0.5 });
	const springY = useSpring(mouseY, { stiffness: 300, damping: 32, mass: 0.5 });

	const clearPreview = useCallback(() => {
		setHoveredProject(null);
		hasPointerPosition.current = false;
		mouseX.set(-PREVIEW_W - PREVIEW_PAD);
		mouseY.set(-PREVIEW_H - PREVIEW_PAD);
		springX.jump(-PREVIEW_W - PREVIEW_PAD);
		springY.jump(-PREVIEW_H - PREVIEW_PAD);
	}, [mouseX, mouseY, springX, springY]);

	// Router-cache / bfcache restores can resurrect hover state from before
	// navigating to a case study; always start (and return) hidden.
	useEffect(() => {
		clearPreview();
	}, [pathname, clearPreview]);

	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			const x = Math.min(Math.max(PREVIEW_PAD, e.clientX + PREVIEW_OFFSET), window.innerWidth - PREVIEW_W - PREVIEW_PAD);
			const y = Math.min(Math.max(PREVIEW_PAD, e.clientY + PREVIEW_OFFSET), window.innerHeight - PREVIEW_H - PREVIEW_PAD);
			if (!hasPointerPosition.current) {
				// First position after mount/restore: jump, don't spring in
				// from off-screen across the page.
				springX.jump(x);
				springY.jump(y);
				hasPointerPosition.current = true;
			}
			mouseX.set(x);
			mouseY.set(y);
		};

		window.addEventListener('mousemove', handleMouseMove, { passive: true });
		window.addEventListener('scroll', clearPreview, { passive: true });
		window.addEventListener('popstate', clearPreview);
		window.addEventListener('pageshow', clearPreview);
		window.addEventListener('blur', clearPreview);
		document.documentElement.addEventListener('mouseleave', clearPreview);
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('scroll', clearPreview);
			window.removeEventListener('popstate', clearPreview);
			window.removeEventListener('pageshow', clearPreview);
			window.removeEventListener('blur', clearPreview);
			document.documentElement.removeEventListener('mouseleave', clearPreview);
			clearPreview();
		};
	}, [mouseX, mouseY, springX, springY, clearPreview]);

	const [query, setQuery] = useState('');
	const [techFilter, setTechFilter] = useState('All');
	const allTech = useMemo(
		() => ['All', ...[...new Set((projects ?? []).flatMap((p) => normalizeTechList(p.technologies)))].sort()],
		[projects]
	);
	const list = useMemo(() => {
		const q = query.trim().toLowerCase();
		return (projects ?? []).filter((p) => {
			const matchesTech = techFilter === 'All' || normalizeTechList(p.technologies).includes(techFilter);
			const matchesQuery =
				!q ||
				[p.title, p.overview, p.location, ...normalizeTechList(p.technologies)]
					.filter(Boolean)
					.join(' ')
					.toLowerCase()
					.includes(q);
			return matchesTech && matchesQuery;
		});
	}, [projects, query, techFilter]);
	const previewX = reducedMotion ? mouseX : springX;
	const previewY = reducedMotion ? mouseY : springY;

	return (
		<PageWrapper>
			<main id='main-content' className='min-h-screen'>
				<div className='container-page'>
					<PageHeader count={projects?.length ?? 0} />


					<div className='mb-6 flex flex-col gap-4 md:flex-row md:items-end md:gap-6'>
						<div className='w-full max-w-md'>
							<label htmlFor='project-search' className='mb-2 block text-sm font-medium'>
								Search projects
							</label>
							<input
								id='project-search'
								type='search'
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								placeholder='Search by name, stack, or place…'
								className='min-h-11 w-full rounded-md border border-edge bg-surface px-3 py-2.5 text-base'
							/>
						</div>
						<div>
							<label htmlFor='project-tech' className='mb-2 block text-sm font-medium'>
								Technology
							</label>
							<select
								id='project-tech'
								value={techFilter}
								onChange={(e) => setTechFilter(e.target.value)}
								className='min-h-11 w-full md:w-auto rounded-md border border-edge bg-surface px-3 py-2.5 text-base'
							>
								{allTech.map((tech) => (
									<option key={tech} value={tech}>
										{tech}
									</option>
								))}
							</select>
						</div>
						<p role='status' className='text-sm text-slate md:ml-auto md:pb-3'>
							Showing {list.length} of {projects?.length ?? 0} projects
						</p>
					</div>
					{list.length === 0 ? (
						<div className='py-16 space-y-5'>
							<p className='font-serif text-xl text-slate'>No projects match that search yet. Try a different term or technology.</p>
							<Button href='/#get-in-touch' variant='outline'>
								Get in touch
							</Button>
						</div>
					) : (
						<>
							<div className='md:hidden space-y-6'>
								<AnimatePresence>
								{list.map((project) => (
									<MobileProjectCard key={project._id} project={project} />
								))}
								</AnimatePresence>
							</div>

							<ul className='hidden md:block relative z-10'>
								<AnimatePresence>
								{list.map((project, i) => {
									const year = projectYear(project.date);
									const showYear = i === 0 || year !== projectYear(list[i - 1].date);
									return <DesktopProjectRow key={project._id} project={project} year={showYear ? year : null} onHover={setHoveredProject} />;
								})}
								</AnimatePresence>
							</ul>

							<AnimatePresence>
								{hoveredProject && <HoverPreview key={hoveredProject._id} project={hoveredProject} x={previewX} y={previewY} reducedMotion={reducedMotion} />}
							</AnimatePresence>

							<div className='mt-16 md:mt-20 pt-10 border-t border-line flex flex-col items-start gap-4'>
								<p className='font-serif text-xl text-slate'>Want something similar?</p>
								<Button href='/#get-in-touch'>Get in touch</Button>
							</div>
						</>
					)}
				</div>
			</main>
		</PageWrapper>
	);
}

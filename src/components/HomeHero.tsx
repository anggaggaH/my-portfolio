'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Magnetic } from '@/components/ui/Magnetic';
import { CountUp } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/button';
import { ClipRevealWords } from '@/components/ui/ClipReveal';
import { heroContent } from '@/content/home';
import { easeOut } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { Project } from '@/types/project';

/**
 * Four project windows fanned diagonally. Back windows show only their top strip + title,
 * so the stack reads as "work" at a glance. Pointer movement shifts the layers at different
 * depths; hovering (or focusing) a window brings it to the front. Each one links to its case study.
 * Slot values are percentages of a 5:4 container; windows are 62% wide at 16:10.
 */
const SLOTS = [
	{ left: 0, top: 51.6, depth: 16 },
	{ left: 12.7, top: 34.4, depth: 11 },
	{ left: 25.3, top: 17.2, depth: 7 },
	{ left: 38, top: 0, depth: 4 },
];

function StackWindow({
	project,
	index,
	mx,
	my,
	active,
	setActive,
	reducedMotion,
}: {
	project: Project;
	index: number;
	mx: MotionValue<number>;
	my: MotionValue<number>;
	active: number | null;
	setActive: (i: number | null) => void;
	reducedMotion: boolean;
}) {
	const slot = SLOTS[index];
	const x = useTransform(mx, [-0.5, 0.5], [slot.depth, -slot.depth]);
	const y = useTransform(my, [-0.5, 0.5], [slot.depth * 0.7, -slot.depth * 0.7]);
	const url = project.mainImage?.asset?.url;
	const isActive = active === index;

	// Continue into the reel on the same page; plain navigation if the reel isn't visible or the click opens a new tab.
	const goToReel = (e: React.MouseEvent) => {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
		const target = [`reel-d-${project._id}`, `reel-m-${project._id}`].map((id) => document.getElementById(id)).find((el) => el && el.offsetParent !== null);
		if (!target) return;
		e.preventDefault();
		target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
	};

	return (
		<motion.div
			className='absolute w-[62%]'
			style={{ left: `${slot.left}%`, top: `${slot.top}%`, zIndex: isActive ? 20 : 10 - index, x: reducedMotion ? 0 : x, y: reducedMotion ? 0 : y }}
		>
			<motion.div
				initial={reducedMotion ? false : { opacity: 0, y: 56 }}
				animate={{ opacity: 1, y: 0, transition: { delay: reducedMotion ? 0 : 0.55 + (3 - index) * 0.12, duration: 0.7, ease: easeOut } }}
				whileHover={reducedMotion ? undefined : { scale: 1.04, y: -6, transition: { duration: 0.25 } }}
				onHoverStart={() => setActive(index)}
				onHoverEnd={() => setActive(null)}
			>
				<Link
					href={`/projects/${project.slug.current}`}
					onClick={goToReel}
					onFocus={() => setActive(index)}
					onBlur={() => setActive(null)}
					className='relative block aspect-[16/10] overflow-hidden rounded-xl bg-surface ring-1 ring-line shadow-[0_24px_48px_-24px_rgba(20,33,61,0.55)]'
				>
					{url && <Image src={url} alt='' fill priority={index < 2} sizes='(max-width: 1024px) 60vw, 520px' className='object-cover object-top' />}
					<span className='absolute left-3 top-3 max-w-[85%] truncate rounded bg-ink px-2.5 py-1 text-xs font-medium text-white'>{project.title}</span>
					<span className='sr-only'>: featured project</span>
				</Link>
			</motion.div>
		</motion.div>
	);
}

function ProjectStack({ projects }: { projects: Project[] }) {
	const reducedMotion = usePrefersReducedMotion();
	const ref = useRef<HTMLDivElement>(null);
	const [active, setActive] = useState<number | null>(null);
	const rawX = useMotionValue(0);
	const rawY = useMotionValue(0);
	const mx = useSpring(rawX, { stiffness: 110, damping: 20 });
	const my = useSpring(rawY, { stiffness: 110, damping: 20 });

	const onMove = (e: React.PointerEvent) => {
		if (reducedMotion || e.pointerType === 'touch' || !ref.current) return;
		const r = ref.current.getBoundingClientRect();
		rawX.set((e.clientX - r.left) / r.width - 0.5);
		rawY.set((e.clientY - r.top) / r.height - 0.5);
	};
	const onLeave = () => {
		rawX.set(0);
		rawY.set(0);
	};

	return (
		<div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className='relative w-full aspect-[5/4]'>
			{projects.slice(0, 4).map((project, i) => (
				<StackWindow key={project._id} project={project} index={i} mx={mx} my={my} active={active} setActive={setActive} reducedMotion={reducedMotion} />
			))}
		</div>
	);
}

export function HomeHero({ projects = [] }: { projects?: Project[] }) {
	const withImages = projects.filter((p) => p.mainImage?.asset?.url);
	const reducedMotion = usePrefersReducedMotion();
	const [phrase, setPhrase] = useState(0);
	const sectionRef = useRef<HTMLElement>(null);
	const [auroraPaused, setAuroraPaused] = useState(false);
	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => setAuroraPaused(!e.isIntersecting), { rootMargin: '80px' });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	useEffect(() => {
		if (reducedMotion) return;
		const id = setInterval(() => setPhrase((i) => (i + 1) % heroContent.rotatingPhrases.length), 3000);
		return () => clearInterval(id);
	}, [reducedMotion]);

	return (
		<section ref={sectionRef} className={`relative min-h-[88svh] flex items-center pt-24 pb-14 md:pb-20 overflow-x-clip ${auroraPaused ? 'is-paused' : ''}`}>
			<div aria-hidden className='hero-grid absolute inset-0' />
			<div aria-hidden className='aurora-blob absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-cobalt/20 blur-3xl' />
			<div aria-hidden className='aurora-blob absolute bottom-[-20%] left-[-8%] h-80 w-80 rounded-full bg-ok/15 blur-3xl [animation-delay:-7s]' />
			<div className='w-full max-w-6xl mx-auto px-5 md:px-8'>
				<div className='grid lg:grid-cols-12 gap-14 lg:gap-8 items-center'>
					<div className='lg:col-span-5 min-w-0'>
						<motion.p initial={reducedMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: easeOut }} className='mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-deep'>{heroContent.eyebrow}</motion.p>
						{/* Sized to its column: 8 letters of the last name must never outgrow it. */}
						<h1 className='text-[clamp(3.5rem,15vw,7rem)] lg:text-[min(6rem,7.6vw)] font-extrabold tracking-tighter leading-[0.9]'>
							<ClipRevealWords text={heroContent.firstName} delay={0.05} as='span' className='block' wordClassName='pb-[0.08em]' />
							<ClipRevealWords text={heroContent.lastName} delay={0.15} as='span' className='block' wordClassName='pb-[0.08em]' />
						</h1>

						<motion.p initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: easeOut, delay: 0.35 }} className='mt-6 text-lg font-semibold tracking-tight'>Fullstack Developer &amp; Product Builder</motion.p>
						<motion.p initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: easeOut, delay: 0.45 }} className='mt-3 font-serif text-xl md:text-2xl text-slate max-w-md leading-snug'>{heroContent.tagline}</motion.p>
						<p className='mt-4 flex min-h-7 items-baseline gap-2 text-base font-medium text-ink' aria-label={`I build ${heroContent.rotatingPhrases[phrase]}`}>
							<span aria-hidden>I build</span>
							<span aria-hidden className='relative inline-block overflow-hidden text-cobalt-deep'>
								<AnimatePresence mode='wait' initial={false}>
									<motion.span key={phrase} initial={reducedMotion ? false : { y: '110%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reducedMotion ? undefined : { y: '-110%', opacity: 0 }} transition={{ duration: 0.4, ease: easeOut }} className='block'>
										{heroContent.rotatingPhrases[phrase]}
									</motion.span>
								</AnimatePresence>
							</span>
						</p>

						<motion.div initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: easeOut, delay: 0.55 }} className='mt-8 flex flex-wrap gap-3'>
							<Magnetic><Button href='/#products'>See my products</Button></Magnetic>
							<Button href='/projects' variant='outline'>
								View case studies
							</Button>
							<Button href='/#get-in-touch' variant='outline'>
								Hire me
							</Button>
						</motion.div>

						<dl className='mt-10 grid grid-cols-3 gap-4 border-y border-line py-5'>
							{heroContent.stats.map((stat) => (
								<div key={stat.label} className='min-w-0'>
									<dd className='text-lg md:text-2xl font-semibold tracking-tight'>{stat.label === '20' ? <CountUp value={20} /> : stat.label}</dd>
									<dt className='mt-1 text-xs md:text-sm text-slate'>{stat.sublabel}</dt>
								</div>
							))}
						</dl>
						<div className='mt-8 flex items-center gap-3'>
							<span className='relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-surface ring-1 ring-line'>
								<Image
									src={heroContent.profileImage}
									alt={`${heroContent.firstName} ${heroContent.lastName}`}
									fill
									sizes='48px'
									className='object-cover scale-[2.2] [transform-origin:68%_20%]'
								/>
							</span>
							<p className='flex items-center gap-2 text-sm text-slate'>
								<span className='pulse-dot h-2 w-2 rounded-full bg-ok' aria-hidden />
								Open to opportunities · Jakarta, working remotely
							</p>
						</div>
					</div>

					{withImages.length > 0 && (
						<div className='lg:col-span-7'>
							<div className='lg:w-[calc(100%_+_max(2rem,(100vw_-_72rem)/2))]'>
								<ProjectStack projects={withImages} />
							</div>
						</div>
					)}
				</div>
			</div>
			<a href='#products' aria-label='Scroll to products' className='scroll-cue absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate transition-colors hover:text-cobalt md:block'>
				<ArrowDown className='h-5 w-5' aria-hidden />
			</a>
		</section>
	);
}

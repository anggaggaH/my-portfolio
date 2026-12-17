'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useScroll, useSpring } from 'framer-motion';
import { easeOut } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

/** Scroll-triggered entrance: fade + rise, once, transform/opacity only. */
export function Reveal({
	children,
	className,
	delay = 0,
	y = 28,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
	y?: number;
}) {
	const reducedMotion = usePrefersReducedMotion();
	if (reducedMotion) return <div className={className}>{children}</div>;
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-64px' }}
			transition={{ duration: 0.65, ease: easeOut, delay }}
		>
			{children}
		</motion.div>
	);
}

/** Animated counter for real, verifiable numbers only. */
export function CountUp({ value, className }: { value: number; className?: string }) {
	const reducedMotion = usePrefersReducedMotion();
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, margin: '-40px' });
	const [display, setDisplay] = useState(reducedMotion ? value : 0);

	useEffect(() => {
		if (!inView || reducedMotion) {
			if (reducedMotion) setDisplay(value);
			return;
		}
		const controls = animate(0, value, {
			duration: 1.2,
			ease: easeOut,
			onUpdate: (v) => setDisplay(Math.round(v)),
		});
		return () => controls.stop();
	}, [inView, reducedMotion, value]);

	return (
		<span ref={ref} className={cn('tabular-nums', className)}>
			{display}
		</span>
	);
}

/** Thin reading-progress bar pinned to the very top of the viewport. */
export function ScrollProgress() {
	const reducedMotion = usePrefersReducedMotion();
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
	if (reducedMotion) return null;
	return (
		<motion.div
			aria-hidden
			className='fixed inset-x-0 top-0 z-[10003] h-[3px] origin-left bg-gradient-to-r from-cobalt via-cobalt-deep to-ok'
			style={{ scaleX }}
		/>
	);
}

/** Infinite keyword marquee; pauses on hover, static under reduced motion (CSS). */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
	const ref = useRef<HTMLDivElement>(null);
	const [paused, setPaused] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting), { rootMargin: '80px' });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	const row = (hidden: boolean) => (
		<ul aria-hidden={hidden || undefined} className='flex shrink-0 items-center gap-8 pr-8'>
			{items.map((item) => (
				<li key={item} className='flex items-center gap-8 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.14em] text-slate'>
					{item}
					<span aria-hidden className='h-1.5 w-1.5 rounded-full bg-cobalt/60' />
				</li>
			))}
		</ul>
	);
	return (
		<div ref={ref} className={cn('marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]', paused && 'is-paused', className)}>
			<div className='marquee-track flex w-max'>
				{row(false)}
				{row(true)}
			</div>
		</div>
	);
}

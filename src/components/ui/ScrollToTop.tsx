'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function ScrollToTop() {
	const [show, setShow] = useState(false);
	const reducedMotion = usePrefersReducedMotion();

	useEffect(() => {
		const onScroll = () => setShow(window.scrollY > Math.max(500, window.innerHeight * 0.9));
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<AnimatePresence>
			{show && (
				<motion.button
					initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.9 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.9 }}
					whileHover={reducedMotion ? undefined : { y: -3 }}
					whileTap={reducedMotion ? undefined : { scale: 0.94 }}
					transition={{ duration: 0.25 }}
					onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
					className='fixed bottom-6 right-6 z-30 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-cobalt'
					aria-label='Back to top'
				>
					<ArrowUp className='h-4 w-4' aria-hidden /> Top
				</motion.button>
			)}
		</AnimatePresence>
	);
}

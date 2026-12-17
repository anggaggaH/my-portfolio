'use client';

import { useEffect, useState } from 'react';

export function ScrollToTop() {
	const [showScrollButton, setShowScrollButton] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const scrollThreshold = document.body.scrollHeight / 2;
			setShowScrollButton(window.scrollY > scrollThreshold);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
	};

	return (
		showScrollButton && (
			<div className='fixed z-30 bottom-6 right-6'>
				<button
					onClick={scrollToTop}
					className='bg-ink text-white min-h-11 px-4 rounded-md shadow-lg hover:bg-cobalt transition-colors text-sm font-semibold'
					aria-label='Back to top'
				>
					↑ Top
				</button>
			</div>
		)
	);
}

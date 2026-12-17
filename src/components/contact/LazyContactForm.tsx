'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

// Defer EmailJS + reCAPTCHA until the contact section approaches the viewport,
// so the badge/script never load over the hero.
const ContactForm = dynamic(() => import('./ContactForm').then((m) => m.ContactForm), {
	ssr: false,
	loading: () => <p className='text-sm text-slate'>Loading form…</p>,
});

export function LazyContactForm() {
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ rootMargin: '400px' }
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<div ref={ref} className='min-h-[28rem]'>
			{visible ? <ContactForm /> : <p className='text-sm text-slate'>Contact form loads as you scroll here.</p>}
			<p className='mt-6 text-xs leading-relaxed text-slate'>
				Your name, email, and message are used only to reply to you. The form is protected by reCAPTCHA.
			</p>
		</div>
	);
}

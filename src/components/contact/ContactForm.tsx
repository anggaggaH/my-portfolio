'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Invisible anti-spam, no visible captcha: a honeypot field, a server-issued
 * render timestamp (minimum fill time), and server-side validation, rate
 * limiting, origin check, and spam heuristics in /api/contact.
 */
export function ContactForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [formToken, setFormToken] = useState('');
	const [isSent, setIsSent] = useState(false);
	const [error, setError] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);

	useEffect(() => {
		let cancelled = false;
		fetch('/api/contact')
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => {
				if (!cancelled && data?.formToken) setFormToken(data.formToken);
			})
			.catch(() => {
				// The server rejects tokenless submits with a refresh hint.
			});
		return () => {
			cancelled = true;
		};
	}, []);

	const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!formRef.current || isSubmitting) return;

		const data = new FormData(formRef.current);
		setIsSubmitting(true);
		setError('');
		setIsSent(false);
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: data.get('name'),
					email: data.get('email'),
					message: data.get('message'),
					company: data.get('company'),
					formToken,
				}),
			});
			const result = await response.json().catch(() => null);
			if (!response.ok) {
				setError(result?.error || 'Failed to send message. Try again.');
				return;
			}
			setIsSent(true);
			formRef.current?.reset();
		} catch {
			setError('Failed to send message. Try again.');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<form ref={formRef} onSubmit={sendEmail} className='relative flex flex-col gap-6'>
			<div>
				<label className='block mb-2 text-sm font-medium text-ink' htmlFor='name'>
					Name
				</label>
				<input
					id='name'
					name='name'
					type='text'
					autoComplete='name'
					required
					className='w-full border border-edge bg-white px-3 py-3 text-base rounded-md'
				/>
			</div>

			<div>
				<label className='block mb-2 text-sm font-medium text-ink' htmlFor='email'>
					Email
				</label>
				<input
					id='email'
					name='email'
					type='email'
					autoComplete='email'
					required
					className='w-full border border-edge bg-white px-3 py-3 text-base rounded-md'
				/>
			</div>

			<div>
				<label className='block mb-2 text-sm font-medium text-ink' htmlFor='message'>
					Message
				</label>
				<textarea
					id='message'
					name='message'
					rows={5}
					required
					className='w-full border border-edge bg-white px-3 py-3 text-base rounded-md resize-y'
				/>
			</div>

			{/* Honeypot: hidden from people, tempting to bots that fill every field. */}
			<div aria-hidden='true' className='absolute -left-[9999px] top-auto h-px w-px overflow-hidden'>
				<label htmlFor='company'>Company</label>
				<input id='company' name='company' type='text' tabIndex={-1} autoComplete='off' />
			</div>

			<button
				type='submit'
				disabled={isSubmitting}
				aria-busy={isSubmitting}
				className='inline-flex w-full min-h-11 items-center justify-center gap-2 bg-cobalt hover:bg-cobalt-deep disabled:opacity-60 text-white px-5 rounded-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none font-semibold text-sm'
			>
				{isSubmitting && <Loader2 size={16} aria-hidden className='animate-spin motion-reduce:animate-none' />}
				{isSubmitting ? 'Sending…' : 'Send Message'}
			</button>

			{isSent && <p role='status' className='text-ok text-sm font-medium'>Message sent successfully!</p>}
			{error && <p role='alert' className='text-red-700 text-sm font-medium'>{error}</p>}
		</form>
	);
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { msUntilTokenReady } from '@/lib/contact/form-timing';

const SUCCESS_VISIBLE_MS = 6_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Invisible anti-spam, no visible captcha: a honeypot field, a server-issued
 * render timestamp (minimum fill time), and server-side validation, rate
 * limiting, origin check, and spam heuristics in /api/contact.
 *
 * After a successful send the form resets, the success note auto-dismisses,
 * and a fresh timing token is fetched so a second legitimate message can be
 * sent straight away. Editing the form clears any stale status, and
 * validation runs in the submit handler (noValidate) so a blocked submit
 * always replaces the old success note with a visible error instead of
 * silently doing nothing behind it.
 */
export function ContactForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [formToken, setFormToken] = useState('');
	const tokenIssuedAtRef = useRef<number | null>(null);
	const [isSent, setIsSent] = useState(false);
	const [error, setError] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);

	const refreshFormToken = useCallback(async () => {
		try {
			const res = await fetch('/api/contact');
			const data = res.ok ? await res.json().catch(() => null) : null;
			if (data?.formToken) {
				setFormToken(data.formToken);
				tokenIssuedAtRef.current = Date.now();
			}
		} catch {
			// The server rejects tokenless submits with a refresh hint.
		}
	}, []);

	useEffect(() => {
		void refreshFormToken();
	}, [refreshFormToken]);

	// Success is a transient confirmation, not a permanent banner: dismiss it
	// so it can never be mistaken for the result of a later submit.
	useEffect(() => {
		if (!isSent) return;
		const timer = setTimeout(() => setIsSent(false), SUCCESS_VISIBLE_MS);
		return () => clearTimeout(timer);
	}, [isSent]);

	const clearStatus = () => {
		if (isSent) setIsSent(false);
		if (error) setError('');
	};

	const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!formRef.current || isSubmitting) return;

		const data = new FormData(formRef.current);
		const name = String(data.get('name') ?? '').trim();
		const email = String(data.get('email') ?? '').trim();
		const message = String(data.get('message') ?? '').trim();

		setIsSent(false);
		if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
			setError('Please add your name, a valid email, and a message of at least 10 characters.');
			return;
		}

		setIsSubmitting(true);
		setError('');
		try {
			// A token fetched right after the previous send is younger than the
			// server's minimum fill time. Wait out the remainder (button shows
			// Sending…) instead of posting instantly and bouncing as too-fast.
			const waitMs = msUntilTokenReady(tokenIssuedAtRef.current, Date.now());
			if (waitMs > 0) await new Promise((resolve) => setTimeout(resolve, waitMs));

			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					email,
					message,
					company: data.get('fax_number'),
					formToken,
				}),
			});
			const result = await response.json().catch(() => null);
			if (!response.ok) {
				setError(result?.error || 'Failed to send message. Try again.');
				// A stale-token rejection needs a fresh token before retrying.
				if (response.status === 400) void refreshFormToken();
				return;
			}
			setIsSent(true);
			formRef.current?.reset();
			// Fresh token for the next message; prefer the one the server
			// returned with the success response, fall back to fetching.
			if (result?.formToken) {
				setFormToken(result.formToken);
				tokenIssuedAtRef.current = Date.now();
			} else {
				void refreshFormToken();
			}
		} catch {
			setError('Failed to send message. Try again.');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<form
			ref={formRef}
			onSubmit={sendEmail}
			onInput={clearStatus}
			noValidate
			className='relative flex flex-col gap-6'
		>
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

			{/* Honeypot: hidden from people, tempting to bots that fill every
			    field. Named like a fax field so browser autofill (which maps
			    "company" to the saved organization) never fills it for a
			    real visitor and silently swallows their message. */}
			<div aria-hidden='true' className='absolute -left-[9999px] top-auto h-px w-px overflow-hidden'>
				<label htmlFor='fax_number'>Fax</label>
				<input id='fax_number' name='fax_number' type='text' tabIndex={-1} autoComplete='off' />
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

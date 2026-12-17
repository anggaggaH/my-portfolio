'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyEmail({ email }: { email: string }) {
	const [copied, setCopied] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => () => {
		if (timer.current) clearTimeout(timer.current);
	}, []);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			if (timer.current) clearTimeout(timer.current);
			timer.current = setTimeout(() => setCopied(false), 2000);
		} catch {
			// Clipboard unavailable (permissions/insecure context): the mailto link still works.
		}
	};

	return (
		<button
			type='button'
			onClick={copy}
			className='inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-md border border-edge bg-surface px-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt active:scale-95 motion-reduce:transform-none'
			aria-label={copied ? 'Email address copied' : 'Copy email address'}
			title='Copy email address'
			aria-live='polite'
		>
			{copied ? <Check className='h-4 w-4 text-ok' aria-hidden /> : <Copy className='h-4 w-4' aria-hidden />}
			{copied ? <span>Copied!</span> : <span className='sr-only'>Copy email</span>}
		</button>
	);
}

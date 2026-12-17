'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'outline' | 'inverse';

type ButtonProps = {
	children: React.ReactNode;
	href: string;
	variant?: Variant;
	className?: string;
};

const variants: Record<Variant, string> = {
	primary: 'bg-cobalt text-white hover:bg-cobalt-deep',
	outline: 'border border-edge text-ink hover:bg-surface',
	inverse: 'border border-white/40 text-white hover:bg-white hover:text-ink',
};

const baseClass = (variant: Variant, className?: string) =>
	cn(
		'inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-md text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transform-none',
		variants[variant],
		className
	);

export function Button({ children, href, variant = 'primary', className }: ButtonProps) {
	const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');

	if (isExternal) {
		return (
			<a href={href} className={baseClass(variant, className)} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
				{children}
			</a>
		);
	}

	return (
		<Link href={href} className={baseClass(variant, className)}>
			{children}
		</Link>
	);
}

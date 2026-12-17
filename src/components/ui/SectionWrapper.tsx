import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionWrapperProps = {
	children: ReactNode;
	className?: string;
	background?: 'mist' | 'ink';
};

/** Static band. The dark `ink` band is reserved for the featured work reel. */
export function SectionWrapper({ children, className, background = 'mist' }: SectionWrapperProps) {
	return <div className={cn(background === 'ink' ? 'bg-ink text-white on-ink' : 'bg-mist', className)}>{children}</div>;
}

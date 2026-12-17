import Image from 'next/image';
import Link from 'next/link';

export function ProjectHero({ title, imageUrl }: { title: string; imageUrl?: string }) {
	return (
		<header className='max-w-6xl mx-auto px-5 md:px-8 pt-28 md:pt-32'>
			<Link href='/projects' className='inline-flex items-center min-h-11 text-sm font-medium text-slate hover:text-cobalt transition-colors'>
				← All projects
			</Link>
			<h1 className='mt-4 text-5xl md:text-7xl font-bold tracking-tighter leading-[0.98] max-w-4xl'>{title}</h1>
			{imageUrl && (
				<div className='mt-10 md:mt-14 relative aspect-[16/9] w-full rounded-xl bg-surface ring-1 ring-line overflow-hidden'>
					<Image src={imageUrl} alt={title} fill priority sizes='(max-width: 1152px) 100vw, 1152px' className='object-contain' />
				</div>
			)}
		</header>
	);
}

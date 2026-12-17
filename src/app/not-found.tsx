'use client';

import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
	return (
		<div className='flex flex-col items-center justify-center min-h-[70vh] text-center p-8 gap-6'>
			<h1 className='text-7xl md:text-9xl font-bold tracking-tight text-cobalt'>404</h1>
			<p className='font-serif text-xl text-slate'>Oops! Page not found.</p>
			<Button href='/'>Back to home</Button>
		</div>
	);
}

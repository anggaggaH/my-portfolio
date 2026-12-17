import { careerTimeline } from '@/content/home';

export function CareerTimeline() {
	return (
		<section id='career' aria-labelledby='career-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>Career</p>
				<div>
					<h2 id='career-title' className='section-title max-w-3xl'>
						6+ years crafting digital interfaces for people, brands, and businesses.
					</h2>

					<ol className='mt-12 border-t border-line'>
						{careerTimeline.map((item) => (
							<li key={item.role + item.year} className='grid md:grid-cols-[9rem_1fr_1fr] gap-2 md:gap-8 py-6 border-b border-line'>
								<p className='text-sm text-slate tabular-nums pt-1'>{item.year}</p>
								<div>
									<h3 className='text-xl font-semibold tracking-tight'>{item.role}</h3>
									<p className='text-slate'>
										{item.company}, {item.type === 'freelance' ? 'Freelance' : 'Full-Time'}
									</p>
								</div>
								{item.outcome && <p className='font-serif text-lg leading-relaxed text-ink/85'>{item.outcome}</p>}
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	);
}

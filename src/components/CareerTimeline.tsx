import { careerTimeline } from '@/content/home';
import { Reveal } from '@/components/ui/Reveal';

export function CareerTimeline() {
	return (
		<section id='career' aria-labelledby='career-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>Career</p>
				<div>
					<Reveal><h2 id='career-title' className='section-title max-w-3xl'>
						Building for the web since 2017 — media, client products, and my own.
					</h2></Reveal>

					<div className='mt-12 border-t border-line'>
						{careerTimeline.map((item, i) => (
							<Reveal key={item.role + item.year} delay={i * 0.1}>
							<article key={item.role + item.year} className='group grid md:grid-cols-[9rem_1fr_1fr] gap-2 md:gap-8 py-6 border-b border-line transition-colors duration-300 hover:bg-surface/60'>
								<p className='text-sm text-slate tabular-nums pt-1'>{item.year}</p>
								<div>
									<h3 className='text-xl font-semibold tracking-tight'>{item.role}</h3>
									<p className='text-slate'>
										{item.company}, {item.type === 'freelance' ? 'Freelance' : 'Full-Time'}
									</p>
								</div>
								{item.outcome && <p className='font-serif text-lg leading-relaxed text-ink/85'>{item.outcome}</p>}
							</article>
							</Reveal>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

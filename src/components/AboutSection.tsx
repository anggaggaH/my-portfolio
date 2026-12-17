import Image from 'next/image';
import { Mail, Linkedin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { aboutContent, heroContent } from '@/content/home';
import { CountUp, Reveal } from '@/components/ui/Reveal';

export function AboutSection() {
	return (
		<section id='about-section' aria-labelledby='about-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>{aboutContent.eyebrow}</p>
				<div>
					<Reveal><h2 id='about-title' className='section-title max-w-3xl'>
						{aboutContent.headline}
					</h2></Reveal>

					<div className='mt-12 grid md:grid-cols-[15rem_1fr] lg:grid-cols-[18rem_1fr] gap-10 lg:gap-14 items-start'>
						{/* The photo has a white background, so it sits on a white panel instead of fighting the page color. */}
						<Reveal className='w-full max-w-[18rem]'><div className='group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white ring-1 ring-line'>
							<Image
								src={heroContent.profileImage}
								alt={`${heroContent.firstName} ${heroContent.lastName}`}
								fill
								sizes='(max-width: 768px) 288px, 288px'
								className='object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none'
							/>
						</div></Reveal>

						<Reveal delay={0.12}><div>
							<div className='space-y-5'>
								{aboutContent.paragraphs.map((paragraph) => (
									<p key={paragraph} className='font-serif text-xl leading-relaxed text-ink/90 max-w-[60ch]'>
										{paragraph}
									</p>
								))}
							</div>

							<ul className='mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate'>
								{aboutContent.focusAreas.map((area) => (
									<li key={area} className='transition-all duration-200 hover:-translate-y-0.5 hover:text-cobalt'>{area}</li>
								))}
							</ul>

							<dl className='mt-10 grid grid-cols-3 border-y border-line'>
								{heroContent.stats.map((stat) => (
									<div key={stat.label} className='py-5 pl-4 first:pl-0 border-l border-line first:border-l-0'>
										<dd className='text-xl md:text-3xl font-semibold tracking-tight break-words'>{stat.label === '20' ? <CountUp value={20} /> : stat.label}</dd>
										<dt className='mt-1 text-sm text-slate'>{stat.sublabel}</dt>
									</div>
								))}
							</dl>

							<div className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-1'>
								<Button href={`mailto:${aboutContent.email}`}>
									<Mail className='w-4 h-4' aria-hidden /> Email Me
								</Button>
								<a href={aboutContent.linkedin} target='_blank' rel='noopener noreferrer' className='flex items-center gap-2 text-sm text-slate hover:text-cobalt transition-colors min-h-11'>
									<Linkedin className='w-4 h-4' aria-hidden /> LinkedIn
								</a>
								<a href={`tel:${aboutContent.phone}`} className='flex items-center gap-2 text-sm text-slate hover:text-cobalt transition-colors min-h-11'>
									<Phone className='w-4 h-4' aria-hidden /> Call
								</a>
							</div>
						</div></Reveal>
					</div>
				</div>
			</div>
		</section>
	);
}

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { LazyContactForm } from '@/components/contact/LazyContactForm';
import { aboutContent, getInTouchContent } from '@/content/home';

const iconLink = 'text-ink hover:text-cobalt transition-colors min-h-11 min-w-11 grid place-items-center';

export function GetInTouchSection() {
	return (
		<section id='get-in-touch' aria-labelledby='contact-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>{getInTouchContent.eyebrow}</p>
				<div className='grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-start'>
					<div className='space-y-8'>
						<div>
							<h2 id='contact-title' className='section-title'>
								{getInTouchContent.headline}
							</h2>
							<p className='mt-5 font-serif text-xl leading-relaxed text-slate max-w-[44ch]'>{getInTouchContent.support}</p>
						</div>

						<div>
							<a
								href={`mailto:${aboutContent.email}`}
								className='text-xl md:text-2xl font-semibold tracking-tight underline decoration-cobalt decoration-2 underline-offset-8 hover:text-cobalt transition-colors break-all'
							>
								{aboutContent.email}
							</a>
							<div className='flex mt-4 -ml-3'>
								<a href={aboutContent.github} target='_blank' rel='noopener noreferrer' aria-label='GitHub' className={iconLink}>
									<FaGithub size={24} />
								</a>
								<a href={aboutContent.linkedin} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn' className={iconLink}>
									<FaLinkedin size={24} />
								</a>
							</div>
						</div>
					</div>

					<div className='rounded-xl border border-line bg-surface p-6 md:p-8'>
						<LazyContactForm />
					</div>
				</div>
			</div>
		</section>
	);
}

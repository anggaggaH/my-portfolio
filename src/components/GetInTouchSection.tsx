import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { LazyContactForm } from '@/components/contact/LazyContactForm';
import { aboutContent, getInTouchContent } from '@/content/home';
import { Reveal } from '@/components/ui/Reveal';
import { CopyEmail } from '@/components/ui/CopyEmail';

const iconLink = 'inline-flex min-h-11 items-center gap-2 rounded-md border border-edge bg-surface px-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt active:scale-95 motion-reduce:transform-none';

export function GetInTouchSection() {
	return (
		<section id='get-in-touch' aria-labelledby='contact-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>{getInTouchContent.eyebrow}</p>
				<div className='grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-start'>
					<Reveal><div className='space-y-8'>
						<div>
							<h2 id='contact-title' className='section-title'>
								{getInTouchContent.headline}
							</h2>
							<p className='mt-5 font-serif text-xl leading-relaxed text-slate max-w-[44ch]'>{getInTouchContent.support}</p>
						</div>

						<div>
							<div className='flex flex-wrap items-center gap-x-3 gap-y-2'>
								<a
									href={`mailto:${aboutContent.email}`}
									className='min-w-0 text-xl md:text-2xl font-semibold tracking-tight underline decoration-cobalt decoration-2 underline-offset-8 hover:text-cobalt transition-colors break-all'
								>
									{aboutContent.email}
								</a>
								<CopyEmail email={aboutContent.email} />
							</div>
							<div className='mt-5'>
								<a
									href={aboutContent.whatsapp}
									target='_blank'
									rel='noopener noreferrer'
									aria-label='Chat with Angga on WhatsApp'
									className='inline-flex min-h-11 items-center gap-2 rounded-md bg-ok px-5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.97] motion-reduce:transform-none'
								>
									<FaWhatsapp size={20} aria-hidden /> Chat on WhatsApp
								</a>
							</div>
							<p className='mt-3 text-sm text-slate'>Jakarta · Remote worldwide · Usually replies within 1 business day</p>
							<div className='mt-5 flex flex-wrap gap-2'>
								<a href={aboutContent.github} target='_blank' rel='noopener noreferrer' aria-label='Angga on GitHub' className={iconLink}>
									<FaGithub size={20} aria-hidden /> GitHub
								</a>
								<a href={aboutContent.linkedin} target='_blank' rel='noopener noreferrer' aria-label='Angga on LinkedIn' className={iconLink}>
									<FaLinkedin size={20} aria-hidden /> LinkedIn
								</a>
							</div>
						</div>
					</div></Reveal>

					<Reveal delay={0.12}><div className='card-lift rounded-xl border border-line bg-surface p-6 md:p-8'>
						<LazyContactForm />
					</div></Reveal>
				</div>
			</div>
		</section>
	);
}

import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { aboutContent } from '@/content/home';

export function Footer() {
	const year = new Date().getFullYear();
	return (
		<footer className='border-t border-line'>
			<div className='max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between'>
				<div>
					<p className='font-semibold'>Angga Hermawan</p>
					<p className='mt-1 text-sm text-slate'>Fullstack Developer &amp; Product Builder · Jakarta, Indonesia</p>
					<a href={`mailto:${aboutContent.email}`} className='text-sm text-slate hover:text-cobalt inline-flex min-h-11 items-center break-all'>
						{aboutContent.email}
					</a>
					<p className='text-xs text-slate max-w-md'>
						© {year} Angga Hermawan. Contact-form details are used only to reply to your message.
					</p>
				</div>
				<div className='flex items-center gap-1'>
					<a href={aboutContent.github} target='_blank' rel='noopener noreferrer' aria-label='GitHub' className='text-slate hover:text-cobalt transition-all duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95 min-h-11 min-w-11 grid place-items-center'>
						<FaGithub size={22} />
					</a>
					<a href={aboutContent.linkedin} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn' className='text-slate hover:text-cobalt transition-all duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95 min-h-11 min-w-11 grid place-items-center'>
						<FaLinkedin size={22} />
					</a>
					<a href={aboutContent.whatsapp} target='_blank' rel='noopener noreferrer' aria-label='WhatsApp' className='text-slate hover:text-cobalt transition-all duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95 min-h-11 min-w-11 grid place-items-center'>
						<FaWhatsapp size={22} />
					</a>
				</div>
			</div>
		</footer>
	);
}

'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { scroller } from 'react-scroll';
import { X, Menu } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { aboutContent } from '@/content/home';
import { cn } from '@/lib/utils';

const navLink = 'link-underline min-h-11 inline-flex items-center text-sm font-medium text-ink hover:text-cobalt transition-colors cursor-pointer';

export function Header() {
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [mounted, setMounted] = useState(false);
	const [activeSection, setActiveSection] = useState<string | null>(null);
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	useEffect(() => {
		if (pathname !== '/') { setActiveSection(null); return; }
		// Deterministic scroll-position tracking: active = last section whose top
		// has passed 40% of the viewport; none while still in the hero.
		const map: [string, string][] = [
			['products', 'products'],
			['featured-projects', 'projects'],
			['about-section', 'about-section'],
			['skills', 'about-section'],
			['career', 'about-section'],
			['get-in-touch', 'get-in-touch'],
		];
		const update = () => {
			const probe = window.scrollY + window.innerHeight * 0.4;
			let current: string | null = null;
			for (const [id, nav] of map) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top + window.scrollY <= probe) current = nav;
			}
			setActiveSection(current);
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
	}, [pathname]);

	useEffect(() => {
		if (!isOpen) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsOpen(false);
		};

		window.addEventListener('keydown', onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener('keydown', onKeyDown);
		};
	}, [isOpen]);

	const scrollToSection = (id: string) => {
		if (pathname === '/') {
			scroller.scrollTo(id, {
				duration: 400,
				delay: 0,
				smooth: 'easeInOutQuart',
				offset: -80,
			});
		} else {
			router.push(`/#${id}`);
		}
		setIsOpen(false);
	};

	const menuItem = 'text-left text-4xl font-semibold tracking-tight hover:text-white/70 transition-all duration-200 hover:translate-x-2 cursor-pointer min-h-11';

	const menu = mounted
		? createPortal(
				<AnimatePresence>
					{isOpen && (
						<div className='fixed inset-0 z-[9999] isolate'>
							<motion.button
								type='button'
								aria-label='Close menu overlay'
								initial={{ opacity: 0 }}
								animate={{ opacity: 0.5 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.25 }}
								className='absolute inset-0 bg-black'
								onClick={() => setIsOpen(false)}
							/>

							<motion.aside
								initial={{ x: '100%' }}
								animate={{ x: 0 }}
								exit={{ x: '100%' }}
								transition={{ type: 'tween', duration: 0.35 }}
								className='on-ink absolute top-0 right-0 h-full w-full md:w-1/2 bg-ink text-white px-6 py-6 md:px-10 md:py-8 flex flex-col justify-between overflow-hidden'
							>
								<div className='relative flex flex-col gap-10 w-full flex-1 overflow-y-auto pt-20'>
									<nav aria-label='Menu'>
										<ul className='flex flex-col gap-2 items-start'>
											<li>
												<button onClick={() => scrollToSection('about-section')} className={menuItem}>
													About Me
												</button>
											</li>
											<li>
												<button onClick={() => scrollToSection('products')} className={menuItem}>Products</button></li><li><Link href='/projects' className={cn(menuItem, 'inline-flex items-center')} onClick={() => setIsOpen(false)}>
													Projects
												</Link>
											</li>
											<li>
												<button onClick={() => scrollToSection('get-in-touch')} className={menuItem}>
													Get In Touch
												</button>
											</li>
										</ul>
									</nav>

									<div>
										<h4 className='text-sm text-white/70 mb-2'>Social</h4>
										<ul className='flex flex-wrap gap-x-6'>
											{[
												['LinkedIn', aboutContent.linkedin],
												['Instagram', 'https://instagram.com/anggaggah_/'],
												['GitHub', aboutContent.github],
											].map(([label, href]) => (
												<li key={label}>
													<a href={href} className='min-h-11 inline-flex items-center hover:text-white/70' target='_blank' rel='noopener noreferrer'>
														{label}
													</a>
												</li>
											))}
										</ul>
									</div>
								</div>

								<div className='pt-6 border-t border-white/20'>
									<a href={`mailto:${aboutContent.email}`} className='text-base min-h-11 inline-flex items-center hover:text-white/70'>
										{aboutContent.email}
									</a>
								</div>
							</motion.aside>
						</div>
					)}
				</AnimatePresence>,
				document.body
			)
		: null;

	return (
		<>
			<header
				className={cn(
					'fixed top-0 left-0 w-full transition-colors duration-300',
					isOpen ? 'z-[10001] pointer-events-none' : 'z-[100]',
					scrolled && !isOpen && 'bg-mist/90 backdrop-blur-md border-b border-line'
				)}
			>
				<div className={cn('max-w-6xl mx-auto px-5 md:px-8 flex justify-between items-center transition-all duration-300', scrolled && !isOpen ? 'h-14' : 'h-16')}>
					<Link
						href='/'
						className={cn(
							'min-h-11 inline-flex items-center text-xl font-bold tracking-tight transition-opacity duration-200',
							isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
						)}
					>
						AH<span className='sr-only'> — Angga Hermawan, home</span>
					</Link>

					<nav aria-label='Primary' className='hidden md:flex items-center gap-8'>
						<button onClick={() => scrollToSection('about-section')} data-active={activeSection === 'about-section'} className={navLink}>
							About Me
						</button>
						<button onClick={() => scrollToSection('products')} data-active={activeSection === 'products'} className={navLink}>Products</button><Link href='/projects' data-active={activeSection === 'projects' || pathname.startsWith('/projects')} className={navLink}>
							Projects
						</Link>
						<button onClick={() => scrollToSection('get-in-touch')} data-active={activeSection === 'get-in-touch'} className={navLink}>
							Get In Touch
						</button>
					</nav>

					<button
						onClick={() => setIsOpen(!isOpen)}
						aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
						aria-expanded={isOpen}
						className={cn('md:hidden btn h-11 w-11 grid place-items-center pointer-events-auto transition-colors', isOpen ? 'text-white' : 'text-ink')}
					>
						{isOpen ? <X size={28} /> : <Menu size={28} />}
					</button>
				</div>
			</header>
			{menu}
		</>
	);
}

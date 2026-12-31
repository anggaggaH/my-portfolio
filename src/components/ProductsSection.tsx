import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { productsContent } from '@/content/home';
import { Reveal } from '@/components/ui/Reveal';
import { QanaahMark, QurataMark, UndanganMark } from '@/components/ProductMarks';

const cardMarks = {
	qurata: { Mark: QurataMark, className: 'h-8 w-8' },
	undangan: { Mark: UndanganMark, className: 'h-7 w-7' },
} as const;

const chipMarks: Record<string, typeof QanaahMark> = {
	Qanaah: QanaahMark,
	"Undangan Syar'i": UndanganMark,
};

export function ProductsSection() {
	return (
		<section id='products' aria-labelledby='products-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>{productsContent.eyebrow}</p>
				<div>
					<Reveal>
						<h2 id='products-title' className='section-title max-w-3xl'>
							{productsContent.headline}
						</h2>
						<p className='mt-4 font-serif text-lg text-slate max-w-[56ch]'>{productsContent.support}</p>
					</Reveal>

					<div className='mt-12 grid gap-5 lg:grid-cols-2'>
						{productsContent.products.map((product, i) => (
							<Reveal key={product.name} delay={i * 0.12} className='h-full'>
							<article
								key={product.name}
								className='card-lift shine group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 md:p-8 shadow-[0_18px_40px_-28px_rgba(20,33,61,0.45)]'
							>
								<div className='flex items-center gap-4'>
									<span className='grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-[#f4f4ee]'>
										{(() => { const { Mark, className } = cardMarks[product.mark]; return <Mark className={`${className} transition-transform duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-110`} />; })()}
									</span>
									<div>
										<p className='text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-deep'>{product.status}</p>
										<h3 className='mt-1 text-3xl font-semibold tracking-tight'>{product.name}</h3>
									</div>
								</div>
								<p className='mt-4 font-serif text-lg leading-relaxed text-ink/90'>{product.description}</p>
								<ul className='mt-6 flex flex-wrap gap-2' aria-label={`${product.name} stack`}>
									{product.stack.map((item) => {
										const ChipMark = chipMarks[item];
										return (
											<li key={item} className='inline-flex items-center gap-1.5 rounded border border-line px-2 py-1 text-xs text-slate transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt'>
												{ChipMark && <ChipMark className='h-4 w-4 shrink-0' />}
												{item}
											</li>
										);
									})}
								</ul>
								<div className='mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8'>
									<a
										href={product.href}
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-cobalt underline decoration-cobalt/40 underline-offset-4 hover:decoration-cobalt'
									>
										{product.cta}
										<ArrowUpRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' aria-hidden />
									</a>
									{product.caseStudy && (
										<Link
											href={product.caseStudy}
											className='inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink'
										>
											Read the case study
										</Link>
									)}
								</div>
							</article>
							</Reveal>
						))}
					</div>

					<Reveal delay={0.1}><div className='mt-12 border-t border-line pt-8'>
						<h3 className='text-xl font-semibold tracking-tight'>Automation &amp; fullstack work I take on</h3>
						<ul className='mt-6 grid gap-6 md:grid-cols-3'>
							{productsContent.automation.map((item) => (
								<li key={item.title} className='group border-l-2 border-line pl-4 transition-colors duration-300 hover:border-cobalt'>
									<h4 className='font-semibold'>{item.title}</h4>
									<p className='mt-2 font-serif leading-relaxed text-slate'>{item.text}</p>
								</li>
							))}
						</ul>
					</div></Reveal>
				</div>
			</div>
		</section>
	);
}

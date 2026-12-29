import { Marquee, Reveal } from '@/components/ui/Reveal';

const skillGroups: Record<string, string[]> = {
	Frontend: ['React', 'Next.js', 'TypeScript', 'Vite', 'Vue', 'Gatsby'],
	Styling: ['Tailwind CSS', 'Bootstrap', 'Element Plus', 'Material UI', 'Sass'],
	'Backend / BaaS': ['Supabase', 'PostgreSQL', 'REST API', 'Midtrans', 'PHP'],
	'Product & Automation': ['Payments', 'Dashboards', 'Workflow automation', 'Analytics'],
	Tools: ['GitHub', 'GitLab', 'VS Code', 'Cursor', 'Grok Build', 'Muse'],
};

const workflowPoints = [
	{
		title: 'Direction stays human',
		text: 'The ideas, product direction, brainstorming, and prototyping calls are mine. Architecture and product decisions do not get outsourced to a model.',
	},
	{
		title: 'AI speeds up the workflow',
		text: 'I use Grok Build and Muse for AI-assisted development: exploring prototypes faster, implementing well-scoped pieces, and drafting tests I then review.',
	},
	{
		title: 'Reviewed before it ships',
		text: 'AI output goes through my code review and testing like any other change. Nothing reaches production just because a tool produced it.',
	},
];

export function SkillsSection() {
	return (
		<section id='skills' aria-labelledby='skills-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>Skills</p>
				<div className='min-w-0'>
					<Reveal><h2 id='skills-title' className='section-title max-w-3xl'>
						Fullstack tools to ship products: interface, data, payments, and automation.
					</h2>
					<p className='mt-4 font-serif text-lg text-slate'>Daily tooling includes Grok Build and Muse for AI-assisted development, alongside Cursor and VS Code.</p></Reveal>
					<Marquee className='mt-10 border-y border-line py-4' items={['React','Next.js','TypeScript','Supabase','PostgreSQL','Midtrans','Tailwind CSS','Automation','Payments','Dashboards']} />

					<div className='mt-12 border-t border-line'>
						{Object.entries(skillGroups).map(([group, items], gi) => (
							<Reveal key={group} delay={gi * 0.07}>
							<div key={group} className='grid md:grid-cols-[11rem_1fr] gap-2 md:gap-8 py-5 border-b border-line'>
								<p className='text-sm text-slate pt-1.5'>{group}</p>
								<div>
									<ul className='flex flex-wrap gap-x-7 gap-y-1 text-2xl font-semibold tracking-tight'>
										{items.map((item) => (
											<li key={item} className='cursor-default transition-all duration-200 hover:-translate-y-1 hover:text-cobalt'>{item}</li>
										))}
									</ul>
								</div>
							</div>
							</Reveal>
						))}
					</div>

					<Reveal delay={0.1}>
						<div className='mt-12'>
							<h3 className='text-xl font-semibold tracking-tight'>Tools &amp; workflow</h3>
							<p className='mt-3 max-w-[62ch] font-serif text-lg leading-relaxed text-slate'>
								I treat AI as a workflow optimizer, not a replacement for judgement. It helps me move faster from idea to prototype to working code, while I keep ownership of what gets built and why.
							</p>
							<ul className='mt-6 grid gap-6 md:grid-cols-3'>
								{workflowPoints.map((point) => (
									<li key={point.title} className='group border-l-2 border-line pl-4 transition-colors duration-300 hover:border-cobalt'>
										<h4 className='font-semibold'>{point.title}</h4>
										<p className='mt-2 font-serif leading-relaxed text-slate'>{point.text}</p>
									</li>
								))}
							</ul>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

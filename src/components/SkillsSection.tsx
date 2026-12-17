const skillGroups: Record<string, string[]> = {
	Frontend: ['React', 'Next.js', 'TypeScript', 'Vite', 'Vue', 'Gatsby'],
	Styling: ['Tailwind CSS', 'Bootstrap', 'Element Plus', 'Material UI', 'Sass'],
	'Backend / BaaS': ['Supabase', 'PostgreSQL', 'REST API', 'Midtrans', 'PHP'],
	'Product & Automation': ['Payments', 'Dashboards', 'Workflow automation', 'Analytics'],
	Tools: ['GitLab', 'GitHub', 'Cursor', 'VS Code'],
};

export function SkillsSection() {
	return (
		<section id='skills' aria-labelledby='skills-title' className='section-container scroll-mt-24'>
			<div className='section-grid'>
				<p className='section-name'>Skills</p>
				<div>
					<h2 id='skills-title' className='section-title max-w-3xl'>
						Fullstack tools to ship products — interface, data, payments, and automation.
					</h2>
					<p className='mt-4 font-serif text-lg text-slate'>Daily tooling: Cursor, VS Code, and AI assistants when they speed up the craft.</p>

					<dl className='mt-12 border-t border-line'>
						{Object.entries(skillGroups).map(([group, items]) => (
							<div key={group} className='grid md:grid-cols-[11rem_1fr] gap-2 md:gap-8 py-5 border-b border-line'>
								<dt className='text-sm text-slate pt-1.5'>{group}</dt>
								<dd>
									<ul className='flex flex-wrap gap-x-7 gap-y-1 text-2xl font-semibold tracking-tight'>
										{items.map((item) => (
											<li key={item}>{item}</li>
										))}
									</ul>
								</dd>
							</div>
						))}
					</dl>
				</div>
			</div>
		</section>
	);
}

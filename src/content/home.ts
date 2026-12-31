export const heroContent = {
	eyebrow: 'Fullstack Developer · Product Builder · Jakarta',
	firstName: 'Angga',
	lastName: 'Hermawan',
	tagline: 'I build automation and digital products end to end — from interface to payments, data, and deployment.',
	rotatingPhrases: ['digital products people pay for', 'automation that removes busywork', 'interfaces that feel fast and human'],
	stats: [
		{ label: 'Since 2017', sublabel: 'Building for the web' },
		{ label: '20', sublabel: 'Case studies' },
		{ label: 'Live', sublabel: 'Products in production' },
	],
	stack: ['React', 'Next.js', 'TypeScript', 'Supabase'],
	profileImage: '/images/profile-hd.webp',
};

export const aboutContent = {
	eyebrow: 'About',
	headline: 'A fullstack developer who ships products, not just pages.',
	paragraphs: [
		'Building for the web since 2017 — across media, client products, freelance work, and now my own digital products under Qurata.',
		'My sweet spot is the whole loop: product thinking, interface, backend and payments, automation, and the details that make software feel fast, clear, and human.',
	],
	focusAreas: ['Fullstack products', 'Automation', 'Next.js', 'Design systems', 'Payments & data'],
	email: 'anggah.net@gmail.com',
	phone: '+6285795281435',
	whatsapp:
		'https://wa.me/6285795281435?text=' +
		encodeURIComponent("Hi Angga, I saw your portfolio and I'd like to discuss a project."),
	linkedin: 'https://linkedin.com/in/angga-hermawan/',
	github: 'https://github.com/anggaggaH',
};

export const careerTimeline = [
	{
		year: '2017–2019',
		role: 'IT Web & Multimedia',
		company: 'PT Netmediatama Televisi',
		type: 'fulltime' as const,
		outcome: 'Built and maintained web & multimedia experiences for a national TV brand.',
	},
	{
		year: '2019–Now',
		role: 'Fullstack / Web Developer',
		company: 'PT Baezeni Digital Services',
		type: 'fulltime' as const,
		outcome: 'Delivering production web products across client work with modern fullstack stacks.',
	},
	{
		year: '2021–now',
		role: 'Freelance Fullstack Developer',
		company: 'Various Clients',
		type: 'freelance' as const,
		outcome: 'Partnering with teams to ship polished products and automation on demand.',
	},
];

export const getInTouchContent = {
	eyebrow: 'Contact',
	headline: "Let's work together",
	support: "Open to freelance, remote, or full-time work — especially products, automation, and fullstack builds. Send a message or reach out directly.",
};

export const projectsPageContent = {
	eyebrow: 'Archive',
	headline: 'Projects',
	support: 'Client work and products of my own — each with the problem, the build, and the result.',
};

export const productsContent = {
	eyebrow: 'Products',
	headline: 'Things I build and run myself.',
	support:
		'Client work taught me the craft. These products are where I own the whole loop — positioning, design, code, payments, and support.',
	products: [
		{
			name: 'Undangan Syar\'i',
			mark: 'undangan' as const,
			status: 'Live product',
			description:
				'Digital invitations for Islamic events: pernikahan, khitanan, aqiqah, tasyakuran, and silaturahmi, with music off by default and hijab-friendly design. 36 designs across five event types (24 Reguler and 12 Premium), guest book, RSVP, maps, and adab guidance built in.',
			stack: ['Next.js', 'TypeScript', 'Supabase', 'Midtrans'],
			href: 'https://undangan-syari.com',
			cta: 'Visit live product',
			caseStudy: '/projects/digital-syari-invitation',
		},
		{
			name: 'Qurata',
			mark: 'qurata' as const,
			status: 'Product studio',
			description:
				'The studio behind my own products: Undangan Syar\'i for Islamic event invitations, Qanaah for family finance and zakat, and Nur Tab, a browser extension live on Firefox (v1.3.0) with a Chrome version prepared.',
			stack: ['Undangan Syar\'i', 'Qanaah', 'Nur Tab'],
			href: 'https://qurata.vercel.app',
			cta: 'Visit Qurata',
			caseStudy: null,
		},
	],
	automation: [
		{ title: 'Payments & checkout', text: 'Midtrans integration, order flows, and the unglamorous edge cases around them.' },
		{ title: 'Data & dashboards', text: 'Supabase/Postgres-backed tools, admin views, and reporting people actually use.' },
		{ title: 'Workflow automation', text: 'Removing repetitive manual steps between forms, messages, and spreadsheets.' },
	],
};

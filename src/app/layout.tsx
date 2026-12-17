import type { Metadata } from 'next';
import { Bricolage_Grotesque, Source_Serif_4 } from 'next/font/google';

import { ClientLayout } from './clientLayout';
import Analytics from '@/components/Analytics';
import RouteChangeTracker from '@/components/RouteChangeTracker';
import './globals.css';
import './styles.scss';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const serif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
	title: {
		default: 'Angga Hermawan | Web Developer',
		template: '%s | Angga Hermawan',
	},
	description: `Angga Hermawan is a Multi-skilled web developer with 6+ years of experience designing, coding, testing, and maintaining web applications. Passionate about creating impactful solutions and building excellent platforms through collaboration and clean code`,
	keywords: ['Frontend Developer', 'Web Developer', 'Web Development', 'Jakarta', 'Desktop Applications', 'Websites'],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en' className={`${display.variable} ${serif.variable}`}>
			<body className='font-sans antialiased'>
				<Analytics />
				<RouteChangeTracker />
				<ClientLayout>{children}</ClientLayout>
			</body>
		</html>
	);
}

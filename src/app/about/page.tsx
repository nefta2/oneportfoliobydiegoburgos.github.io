import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import WhiteButton from '../components/white-button';
import Timeline from '../components/timeline';
import Reveal, { RevealItem } from '../components/reveal';
import PageHeader, { SectionHeading } from '../components/page-header';
import Image from 'next/image';
import { AUTHOR_JOB_TITLE, AUTHOR_LOCATION, AUTHOR_TAGLINE } from '../site';

const spaceGrotesk = Space_Grotesk({
	weight: '300',
	subsets: ['latin'],
});
export const metadata: Metadata = {
	title: 'About Me',
	description:
		'Diego Burgos is a Product Engineer and frontend developer with 3+ years building user-facing web products, from understanding the user problem to designing it in Figma and shipping it in React and TypeScript.',
	alternates: { canonical: '/about' },
};

/* Content mirrors the 2026 resume — keep it in step with that, not invented. */

const HIGHLIGHTS = [
	{ value: '3+', label: 'Years building web products' },
	{ value: '30%', label: 'Fewer data-entry errors' },
	{ value: '10–15', label: 'Screens per day with AI' },
];

const workExperience = [
	{
		title: 'Intech Ideas International',
		subtitle: 'UI/UX Developer',
		year: 'Nov 2025 – Present',
		description: 'Clients include IRYS Insurtech.',
		points: [
			'Built the company’s marketing design system as a Markdown spec using Claude Code and the Figma MCP connector, giving the team and its AI tools one source of truth for on-brand design.',
			'Used that design system to develop 10–15 screens per day with Claude, keeping every screen on-brand and reviewing each output for quality and consistency.',
			'Partner with product stakeholders to turn business requirements into user flows, prototypes and implementation-ready designs focused on usability and accessibility.',
			'Work with engineering teams to keep designs technically feasible and aligned with development constraints.',
		],
	},
	{
		title: 'Cheil Worldwide',
		subtitle: 'Frontend Developer',
		year: 'Nov 2023 – Nov 2025',
		description:
			'Key projects: Retail Management Dashboard, Logistics Map Integration Tool.',
		points: [
			'Led frontend development of internal retail-management tools used across Latin America, built in React and Tailwind CSS from Figma designs.',
			'Shipped a real-time logistics dashboard combining Google Maps and MarineTraffic APIs for live vessel tracking and shipment visibility.',
			'Built an editable data table on TanStack Table with inline editing, image uploads, Excel export and role-based views.',
			'Cut user data-entry errors by 30% through input validation, clearer editing workflows and inline UI cues.',
			'Moved data filtering to query-based API calls, speeding up large views and letting users slice data precisely.',
			'Made the platform usable on mobile for field users with responsive layouts and Floating UI modals tailored to restricted roles.',
			'Redesigned navigation and page layout of the Retail Management platform to simplify core user flows.',
		],
	},
	{
		title: 'Foundever',
		subtitle: 'Customer Support Specialist',
		year: 'Jan 2023 – Nov 2023',
		points: [
			'Supported members of U.S. credit unions with account transactions, card blocking and issue reporting, consistently meeting or exceeding team KPIs.',
			'Recognized for reliability and problem-solving in a high-volume, metrics-driven environment.',
		],
	},
];

const technicalSkills = [
	{
		title: 'Languages',
		description: 'JavaScript, TypeScript, HTML, CSS, SCSS, Python.',
	},
	{
		title: 'Frameworks & Libraries',
		description:
			'React, Next.js, SvelteKit, Vite, Tailwind CSS, TanStack Table, Floating UI.',
	},
	{
		title: 'Design',
		description: 'Figma, design systems, responsive design, UI/UX design.',
	},
	{
		title: 'APIs & Data',
		description: 'REST API integration, Google Maps API, DBeaver.',
	},
	{
		title: 'Tools & Workflow',
		description:
			'Git, GitHub, AI-assisted development (Claude Code, Claude Cowork, MCP connectors such as Figma).',
	},
];

const education = [
	{
		title: 'Bachelor of Software Engineering',
		subtitle: 'Technological University of Panama',
		year: '2020 – 2024',
	},
	{
		title: 'Legacy JavaScript Algorithms and Data Structures',
		subtitle: 'freeCodeCamp',
		year: '2023',
	},
	{
		title: 'Anthropic Courses',
		subtitle: 'Anthropic',
		description:
			'Claude Code in Action, Introduction to Model Context Protocol, Introduction to Agent Skills.',
	},
];

const languages = [
	{ title: 'Spanish', description: 'Native.' },
	{ title: 'English', description: 'Fluent.' },
];

export default function About() {
	return (
		<div
			className={`${spaceGrotesk.className} flex flex-col h-full mx-5 my-5 lg:mx-40`}
		>
			<PageHeader eyebrow="About me" title="My name is Diego Burgos." />

			<Reveal
				stagger
				amount={0.15}
				// `lg:items-center` because the portrait is much taller than the bio;
				// top-aligning them left a large void under the button.
				className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start lg:items-center justify-between pt-10 lg:pt-16"
			>
				{/* Same classes as the page header's intro, so the bio reads as one
				    family with the intro lines on `/works` and `/contact-me`. */}
				<RevealItem className="flex flex-col gap-8 lg:gap-10 max-w-[520px]">
					<div className="flex flex-col gap-4">
						<p className="text-[12px] lg:text-[14px] tracking-[0.25em] uppercase text-[#ededed]">
							{AUTHOR_JOB_TITLE} · {AUTHOR_LOCATION}
						</p>
						{/* Emphasis is the foreground colour against the muted body —
						    the site has no accent colour and loads no bold weight. */}
						<p className="text-[16px] lg:text-[18px] text-[#898989]">
							I’m a{' '}
							<strong className="font-light text-[#ededed]">
								Product Engineer and frontend developer
							</strong>{' '}
							with{' '}
							<strong className="font-light text-[#ededed]">
								3+ years
							</strong>{' '}
							building user-facing web products, from understanding the user
							problem to designing it in{' '}
							<strong className="font-light text-[#ededed]">Figma</strong>{' '}
							and shipping it in{' '}
							<strong className="font-light text-[#ededed]">
								React and TypeScript
							</strong>
							. I use{' '}
							<strong className="font-light text-[#ededed]">
								AI-assisted development
							</strong>{' '}
							to move from idea to working product faster.
						</p>

						{/* Recruiter-facing proof points. Every figure is from the
						    resume's experience section — don't add one that isn't. */}
						<dl className="grid grid-cols-3 gap-4 border-t border-white pt-5 sm:border-t-[0.5px]">
							{HIGHLIGHTS.map(({ value, label }) => (
								<div key={label} className="flex flex-col gap-2">
									<dt className="text-[11px] lg:text-[12px] tracking-[0.15em] uppercase text-[#898989]">
										{label}
									</dt>
									<dd className="order-first text-[28px] lg:text-[36px] leading-none text-[#ededed]">
										{value}
									</dd>
								</div>
							))}
						</dl>

						<p className="text-[12px] lg:text-[14px] tracking-[0.2em] uppercase text-[#898989]">
							{AUTHOR_TAGLINE}
						</p>
					</div>
					<WhiteButton
						title="Contact me"
						horizontalPadding={60}
						route="/contact-me"
						width={250}
					/>
				</RevealItem>

				<RevealItem className="w-full lg:w-[420px] shrink-0">
					{/* Clipped wrapper so the portrait can settle from a slight
					    over-scale on hover without spilling past its corners. */}
					<div className="overflow-hidden rounded-lg">
						<Image
							src="/about-me.jpg"
							alt="Diego Burgos at a museum"
							width={500}
							height={900}
							className="w-full h-auto transition-transform duration-700 ease-editorial hover:scale-[1.04]"
							priority
						/>
					</div>
				</RevealItem>
			</Reveal>

			<SectionHeading>My Experience</SectionHeading>
			<Timeline data={workExperience} />

			<SectionHeading>Technical Skills</SectionHeading>
			<Timeline data={technicalSkills} />

			<SectionHeading>Education &amp; Certifications</SectionHeading>
			<Timeline data={education} />

			<SectionHeading>Languages</SectionHeading>
			<Timeline data={languages} />
		</div>
	);
}

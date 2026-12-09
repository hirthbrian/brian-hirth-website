export interface ResumeData {
	lang: 'en' | 'fr';
	meta: { title: string; description: string };
	name: string;
	role: string;
	photoAlt: string;
	languageToggleLabel: string;
	cv: { label: string; href: string };
	links: { label: string; icon: string; href: string }[];
	headings: {
		about: string;
		experience: string;
		internships: string;
		techStack: string;
		projects: string;
		education: string;
		languages: string;
	};
	about: string[];
	experience: {
		company: string;
		url?: string;
		title: string;
		period: string;
		location: string;
		summary?: string;
		bullets: string[];
		note?: string;
	}[];
	internships: { title: string; company: string; period: string }[];
	techStack: { group: string; items: string[] }[];
	projects: { name: string; url: string; description: string; stack: string }[];
	education: { degree: string; school: string; period: string }[];
	languages: { name: string; level: string }[];
}

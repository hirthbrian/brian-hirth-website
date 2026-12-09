export interface AppLink {
	store: 'appStore' | 'googlePlay';
	url: string;
}

export interface ResumeData {
	lang: 'en' | 'fr';
	meta: { title: string; description: string; ogImage: string };
	name: string;
	role: string;
	location: string;
	contactLabel: string;
	languageToggleLabel: string;
	themeToggleLabel: string;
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
		apps?: AppLink[];
		logo?: string;
	}[];
	internships: { title: string; company: string; period: string; logo?: string }[];
	techStack: { group: string; items: string[] }[];
	projects: { name: string; description: string; stack: string; apps: AppLink[]; logo?: string }[];
	education: { degree: string; school: string; period: string; logo?: string }[];
	languages: { name: string; level: string }[];
}

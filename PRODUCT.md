# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- **Recruiters** scanning in under a minute: title, years of experience, companies, stack, and how to get in touch.
- **Tech leads and CTOs** reading deeper: what Brian shipped, how, with which stack, and real apps they can open.

The page serves both with a fast top layer and depth underneath. Visitors arrive in English or French (France / Europe).

## Product Purpose

hirthbrian.com is Brian Hirth's personal resume site. He is a Senior React Native Engineer based in Strasbourg, France. Success means the visitor emails him. LinkedIn and the PDF CV are secondary actions.

## Positioning

Almost 10 years of mobile development, 6+ as Lead React Native Engineer, with apps live on the App Store and Google Play (Perlego: 20,000+ users, a 4+ rating, launched and led for 4 years). He works across mobile, web (React, Next.js) and backend (Node.js, PostgreSQL), and uses AI-assisted development daily.

## Operating Context

- Bilingual: English at `/`, French at `/fr/` (hreflang-linked). The EN | FR switch links between them; the choice is remembered and old `?lang=fr` links redirect to `/fr/`.
- Visitors are often on a phone (opening a link from LinkedIn or an email) or on a desktop while comparing candidates.

## Capabilities and Constraints

- Stack: Astro 7 static build, deployed as a Cloudflare Worker serving `dist/`. Node 26.
- Content lives in `src/data/en.json` and `src/data/fr.json` (types in `src/data/types.ts`). Their source of truth is `/Users/brian/Documents/linkedin-profile/profile.md`.
- One page per language, no other routes.
- Sections: About, Work Experience (with App Store / Google Play links), Internships, Tech Stack, Projects, Education, Languages.
- One-page PDF CVs (`public/CV_Brian_Hirth_EN.pdf` / `_FR.pdf`) are generated from the same JSON by `npm run cv` (needs Google Chrome). Rerun it and commit the PDFs after any content change. Which bullets each job keeps on the CV is set by `cvBullets`; the phone number appears only on the CV.

## Brand Commitments

- Name: Brian Hirth. Domain: hirthbrian.com.
- The profile photo stays (`public/images/profile.jpg`).
- Voice is first-person, plain and factual, taken from the LinkedIn profile.

## Evidence on Hand

- Real figures in the copy: Perlego (20,000 users, a 4+ rating, a team of 6, 85% test coverage) and Sportyma (5,000 users, a 4.5+ rating, a team of 3).
- Store links for Choupidou, Epsor, Perlego and Recetta.
- Do not invent testimonials, logos, client quotes or metrics beyond these.

## Product Principles

1. Contact is one obvious step away from anywhere on the page.
2. Scannable first, deep second: a recruiter gets the gist from the first screen, and an engineer finds proof below.
3. Real work over adjectives: shipped apps, numbers and store links carry the claims.
4. Both languages are first-class. French is not a translation afterthought.
5. Fast and light, like the apps he builds.

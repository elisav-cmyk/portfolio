import React from 'react';
import ecosystemHeroImage from 'figma:asset/774fe7984e90b868f7bef781139dec0d74a4f332.webp';
import { CaseStudyTemplate, CaseStudyData } from './CaseStudyTemplate';

const data: CaseStudyData = {
  id: 'ecosystem-infrastructure',
  hero: { src: ecosystemHeroImage, alt: 'Design system and infrastructure', position: 'object-top' },
  tag: 'Design Systems',
  years: '2022-2025',
  title: 'Reactivating Pharos',
  subtitle: "Pharos, One Admin and accessibility across JSTOR",
  role: 'Director, Product Design, JSTOR',
  partners: 'Product Design, Engineering, Product Management',
  glance: "Set governance for JSTOR's design system after its team was disbanded, hired the accessibility lead whose program cut errors 98%, and guided one admin experience in place of several.",
  context: [
    "JSTOR's products had grown apart. Teams built with different components, institutions managed their accounts through several separate admin tools, and accessibility varied from page to page. For a platform serving institutions in 194 countries, that meant slower launches, more inconsistency, and a real risk of shutting people out.",
  ],
  moves: [
    {
      title: 'Set governance for a system without a team',
      paragraphs: [
        "The dedicated team behind Pharos, JSTOR's design system, had been disbanded, and the cross-functional Pharos wickies guild was losing momentum. The problem wasn't missing components; it was the loss of central ownership. As executive champion, I accepted a federated model and argued in exchange for clear owners, GitHub contribution paths, acceptance criteria and maintenance expectations. I also pushed for a modern workflow built around reusable components documented in Storybook and checked with Chromatic visual regression testing. More recently, developers connected the Pharos GitHub repository to their AI coding tools. We chose Figma's and Storybook's MCP servers over Code Connect. Figma's MCP is live on our designs, though it doesn't yet support every language we use, such as Vue. We now write specs in Claude for delivery, and we're testing shipping that work to production.",
      ],
    },
    {
      title: 'Built accessibility into the work',
      paragraphs: [
        'I hired an accessibility lead in 2021 and gave him room to build a program of automated checks, manual audits and early reviews with designers, so problems were caught before they shipped instead of after.',
        "The team also designed an Alt text button on JSTOR images that generates AI-written alt text. In the first evaluation, reviewers accepted 93% of 942 descriptions as is or with light edits, against a 75% goal. Screen-reader testing showed the text wasn't consistently announced, so the next round tests with people who rely on screen readers. School Library Journal reported in 2026 that it meets WCAG 2.0 Level A and AA.",
      ],
    },
    {
      title: 'Brought admin tools together',
      paragraphs: [
        'I guided the designer who combined scattered admin tools (reporting, user management and access) into one experience. It was designed around four very different roles (institutions, consortia, contributors and publishers) and connected to library systems such as Alma to keep holdings up to date automatically.',
      ],
    },
  ],
  results: [
    '98% fewer accessibility errors, placing JSTOR in the Top 1% of the WebAIM Million homepage evaluation.',
    "60 to 70% of JSTOR's products use Pharos, with the rest planned.",
    'One admin experience in place of several separate tools. Publisher Admin activation rose from 28% in 2025 to 55% in 2026 so far (523 to 1,033 publishers), in a program that also included outreach and email campaigns.',
  ],
  why: [
    'Good systems let a small design team do consistent, accessible work across a larger organization.',
  ],
};

interface Props {
  onBack: () => void;
  onNavigate?: (caseStudyId: string) => void;
}

export const EcosystemInfrastructure: React.FC<Props> = ({ onNavigate }) => (
  <CaseStudyTemplate data={data} onNavigate={onNavigate} />
);

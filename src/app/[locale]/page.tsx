import { notFound } from 'next/navigation';
import RepositoryFactory from '@/core/factories/repositoryFactory';
import HeroSection from '@/components/sections/HeroSection';
import VideoSection from '@/components/sections/VideoSection';
import AboutSection from '@/components/sections/AboutSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';
import { locales, type Locale } from '@/i18n/messages';
import { sameAs, siteName, siteUrl } from '@/lib/site';
import type { Project } from '@/core/domain/types';

function buildJsonLd(locale: Locale, projects: Project[]) {
  const isEn = locale === 'en';
  const pageUrl = `${siteUrl}/${locale}`;
  const personId = `${siteUrl}/#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: siteName,
        alternateName: 'Leon Trindade',
        givenName: 'Leon',
        familyName: 'Mendonça Trindade',
        jobTitle: 'Software Engineer',
        url: siteUrl,
        image: `${siteUrl}/profile-portifolio.jpg`,
        sameAs,
        knowsAbout: [
          'Software Engineering',
          'Next.js',
          'React',
          'TypeScript',
          'ASP.NET Core',
          'NestJS',
          'Java Spring Boot',
          'PostgreSQL',
          'Docker',
          'AI Agents',
          'Spec-Driven Development',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        inLanguage: ['pt-BR', 'en'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: isEn ? `${siteName} | Software Engineer Portfolio` : `${siteName} | Portfólio de Software Engineer`,
        inLanguage: isEn ? 'en' : 'pt-BR',
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': personId },
        primaryImageOfPage: `${siteUrl}/profile-portifolio.jpg`,
        hasPart: {
          '@type': 'ItemList',
          name: isEn ? 'Projects' : 'Projetos',
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'CreativeWork',
              name: project.title,
              url: project.link,
              image: project.image.startsWith('http') ? project.image : `${siteUrl}${project.image}`,
              keywords: project.tags.join(', '),
              creator: { '@id': personId },
            },
          })),
        },
      },
    ],
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params;
  if (!locales.includes(value as Locale)) notFound();
  const locale = value as Locale;
  const [projects, testimonials, contacts] = await Promise.all([
    RepositoryFactory.getProjectRepository().getProjects(),
    RepositoryFactory.getTestimonialRepository().getTestimonials(),
    RepositoryFactory.getContactRepository().getContacts(),
  ]);

  const jsonLd = JSON.stringify(buildJsonLd(locale, projects)).replace(/</g, '\\u003c');

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    <HeroSection locale={locale} />
    <VideoSection locale={locale} />
    <ProjectsSection projects={projects} locale={locale} />
    <TestimonialsSection testimonials={testimonials} locale={locale} />
    <AboutSection locale={locale} />
    <ContactSection contacts={contacts} locale={locale} />
  </>;
}

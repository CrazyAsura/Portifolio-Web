import type { Metadata, Viewport } from 'next';
import { keywords, siteName, siteUrl } from '@/lib/site';
import { notFound } from 'next/navigation';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import '../globals.css';
import 'devicon/devicon.min.css';
import { Providers } from '@/providers/Providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Dock from '@/components/layout/Dock';
import ScrollToTop from '@/components/effects/ScrollToTop';
import ScrollProgress from '@/components/effects/ScrollProgress';
import SiteLoader from '@/components/effects/SiteLoader';
import { locales, type Locale } from '@/i18n/messages';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const instrumentSerif = Instrument_Serif({
  variable: '--font-serif-editorial',
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
});

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  const isEn = locale === 'en';
  const title = isEn ? 'Leon Mendonça Trindade | Software Engineer Portfolio' : 'Leon Mendonça Trindade | Portfólio de Software Engineer';
  const description = isEn
    ? 'Portfolio of Leon Mendonça Trindade, Software Engineer building web apps with Next.js, React, TypeScript, ASP.NET Core and AI agents. See projects, client feedback and contact.'
    : 'Portfólio de Leon Mendonça Trindade, Software Engineer que desenvolve aplicações web com Next.js, React, TypeScript, ASP.NET Core e agentes de IA. Veja projetos, depoimentos e contato.';
  const ogImage = {
    url: '/profile-portifolio.jpg',
    alt: isEn ? 'Portrait of Leon Mendonça Trindade' : 'Retrato de Leon Mendonça Trindade',
  };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: siteName,
    keywords,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    category: 'technology',
    alternates: {
      canonical: `/${locale}`,
      languages: { 'pt-BR': '/pt', en: '/en', 'x-default': '/pt' },
    },
    openGraph: {
      type: 'profile',
      url: `/${locale}`,
      siteName,
      title,
      description,
      locale: isEn ? 'en_US' : 'pt_BR',
      alternateLocale: isEn ? ['pt_BR'] : ['en_US'],
      firstName: 'Leon',
      lastName: 'Mendonça Trindade',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    formatDetection: { telephone: false },
    verification: { google: 'qfi24LQfFj7o4lUA-jPK-bH7Ob9K2KGmyortzW53CCk' },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#141513' },
    { media: '(prefers-color-scheme: light)', color: '#f5f3ed' },
  ],
};

const themeScript = `try{var p=localStorage.getItem('persist:portfolio-leon-v1');var m=p?JSON.parse(JSON.parse(p).theme).mode:'dark';m=m==='light'?'light':'dark';document.documentElement.classList.toggle('dark',m==='dark');document.documentElement.style.colorScheme=m}catch{};try{if(sessionStorage.getItem('lt-loader-seen'))document.documentElement.classList.add('loader-skip')}catch{};`;

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: value } = await params;
  if (!locales.includes(value as Locale)) notFound();
  const locale = value as Locale;

  return (
    <html lang={locale === 'pt' ? 'pt-BR' : 'en'} className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{'.site-loader{display:none!important}'}</style></noscript>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground">
          {locale === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}
        </a>
        <Providers>
          <SiteLoader label={locale === 'pt' ? 'Carregando portfólio' : 'Loading portfolio'} />
          <ScrollProgress />
          <Header locale={locale} />
          <main id="conteudo">{children}</main>
          <Dock locale={locale} />
          <ScrollToTop locale={locale} />
          <Footer locale={locale} />
        </Providers>
      </body>
    </html>
  );
}

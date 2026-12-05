export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
  objectPosition?: string;
  /** Width / height of the screenshot. Defaults to 1.5. */
  imageAspect?: number;
}

export interface Contact {
  id: string;
  platform: string;
  value: string;
  href: string;
  iconName: string;
  category: string;
}

export interface TechSkill {
  name: string;
  category: 'frontend' | 'backend' | 'state' | 'tools' | 'database';
}

export interface Testimonial {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: {
    pt: string;
    en: string;
  };
}

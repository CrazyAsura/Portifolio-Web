import { Project } from '../domain/types';
import { ProjectRepository } from '../ports/projectRepository';

export class StaticProjectRepository implements ProjectRepository {
  private projects: Project[] = [
    {
      id: '1',
      title: 'PSG Senac Sergipe',
      category: 'Educação & Institucional',
      description:
        'Portal do Programa Senac de Gratuidade em Sergipe. Participei de todo o ciclo, das reuniões de levantamento de requisitos com os stakeholders até a implantação.',
      image: '/psg-image.jpeg',
      link: 'https://psg.se.senac.br',
      tags: ['Next.js', 'NestJS'],
      objectPosition: 'top',
      imageAspect: 2880 / 1248,
    },
    {
      id: '3',
      title: 'Rede de Talentos Senac',
      category: 'Empregabilidade & Institucional',
      description:
        'Plataforma do Senac Sergipe que conecta egressos às empresas com vagas abertas. Participei de todo o ciclo, das reuniões de levantamento de requisitos com os stakeholders até a implantação.',
      image: '/rede-talentos-image.jpeg',
      link: 'https://redetalentos.se.senac.br',
      tags: ['Next.js', 'Spring Boot'],
      objectPosition: 'top',
      imageAspect: 1.6,
    },
    {
      id: '2',
      title: 'Portfólio Matheus Mendonça',
      category: 'Identidade Digital & Acadêmico',
      description:
        'Portfólio acadêmico e curricular desenvolvido para estudante de Psicologia, apresentando vivências clínicas supervisionadas, inclusão escolar e trajetória formativa.',
      image: '/matheus-portifolio-image.jpeg',
      link: 'https://portifolio-matheus-mt.vercel.app/',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
      objectPosition: 'top',
      imageAspect: 1.6,
    },
  ];

  async getProjects(): Promise<Project[]> {
    return this.projects;
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return this.projects;
  }
}

import { Project } from '../domain/types';
import { ProjectRepository } from '../ports/projectRepository';

export class StaticProjectRepository implements ProjectRepository {
  private projects: Project[] = [
    {
      id: '1',
      title: 'PSG Senac Sergipe',
      category: 'Educação & Institucional',
      description: 'Portal do Programa Senac de Gratuidade em Sergipe. Participei de todo o ciclo, das reuniões de levantamento de requisitos com os stakeholders até a implantação.',
      image: '/psg-image.jpeg',
      link: 'https://psg.se.senac.br',
      tags: ['Next.js', 'NestJS'],
      objectPosition: 'top',
      imageAspect: 2880 / 1248
    }
  ];

  async getProjects(): Promise<Project[]> {
    return this.projects;
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return this.projects;
  }
}

import { Testimonial } from '../domain/types';
import { TestimonialRepository } from '../ports/testimonialRepository';

export class StaticTestimonialRepository implements TestimonialRepository {
  private testimonials: Testimonial[] = [
    {
      id: '1',
      author: 'Matheus',
      rating: 5,
      comment: {
        pt: 'Muito obrigado pelo projeto. O portfólio ficou exatamente como eu precisava, com leitura clara, organização cuidadosa e ótimo acabamento em cada detalhe.',
        en: 'Thank you very much for the project. The portfolio turned out just as I needed, with clear reading flow, thoughtful organization, and great attention to detail.',
      },
    },
  ];

  async getTestimonials(): Promise<Testimonial[]> {
    return this.testimonials;
  }
}

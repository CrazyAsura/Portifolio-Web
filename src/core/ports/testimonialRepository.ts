import { Testimonial } from '../domain/types';

export interface TestimonialRepository {
  getTestimonials(): Promise<Testimonial[]>;
}

import { ProjectRepository } from '../ports/projectRepository';
import { ContactRepository } from '../ports/contactRepository';
import { TestimonialRepository } from '../ports/testimonialRepository';
import { StaticProjectRepository } from '../adapters/staticProjectRepository';
import { StaticContactRepository } from '../adapters/staticContactRepository';
import { StaticTestimonialRepository } from '../adapters/staticTestimonialRepository';

class RepositoryFactory {
  private static projectRepoInstance: ProjectRepository;
  private static contactRepoInstance: ContactRepository;
  private static testimonialRepoInstance: TestimonialRepository;

  public static getProjectRepository(): ProjectRepository {
    if (!this.projectRepoInstance) {
      this.projectRepoInstance = new StaticProjectRepository();
    }
    return this.projectRepoInstance;
  }

  public static getContactRepository(): ContactRepository {
    if (!this.contactRepoInstance) {
      this.contactRepoInstance = new StaticContactRepository();
    }
    return this.contactRepoInstance;
  }

  public static getTestimonialRepository(): TestimonialRepository {
    if (!this.testimonialRepoInstance) {
      this.testimonialRepoInstance = new StaticTestimonialRepository();
    }
    return this.testimonialRepoInstance;
  }
}

export default RepositoryFactory;

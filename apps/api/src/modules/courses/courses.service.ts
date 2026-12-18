import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CourseDetail, CourseSummary } from '@ucoursehub/shared';
import { COURSES_REPOSITORY, CoursesRepository } from './courses.repository';

@Injectable()
export class CoursesService {
  constructor(
    @Inject(COURSES_REPOSITORY)
    private readonly coursesRepository: CoursesRepository,
  ) {}

  findAll(department?: string): Promise<CourseSummary[]> {
    return this.coursesRepository.findAll(department);
  }

  async findByCode(code: string): Promise<CourseDetail> {
    const course = await this.coursesRepository.findByCode(code);
    if (!course) {
      throw new NotFoundException(`Course "${code}" not found`);
    }
    return course;
  }
}

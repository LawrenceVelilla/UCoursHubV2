import { CourseDetail, CourseSummary } from '@ucoursehub/shared';

export const COURSES_REPOSITORY = Symbol('COURSES_REPOSITORY');

export interface CoursesRepository {
  findAll(department?: string): Promise<CourseSummary[]>;
  findByCode(code: string): Promise<CourseDetail | null>;
}

import { Injectable } from '@nestjs/common';
import { CourseDetail, CourseSummary } from '@ucoursehub/shared';
import { CoursesRepository } from './courses.repository';

const SAMPLE_COURSES: CourseDetail[] = [
  {
    id: 'course-cs101',
    code: 'CS101',
    title: 'Introduction to Computer Science',
    department: 'CS',
    credits: 3,
    description: 'Foundational programming, problem solving, and computational thinking.',
    prerequisites: [],
    corequisites: [],
    antirequisites: [],
    termsOffered: ['Fall', 'Spring'],
  },
  {
    id: 'course-cs201',
    code: 'CS201',
    title: 'Data Structures & Algorithms',
    department: 'CS',
    credits: 4,
    description:
      'Linear and nonlinear data structures, algorithm analysis, recursion, graphs, and sorting.',
    prerequisites: [{ courseCode: 'CS101', type: 'PREREQUISITE', minimumGrade: 'C' }],
    corequisites: [{ courseCode: 'MATH210', type: 'COREQUISITE' }],
    antirequisites: [],
    termsOffered: ['Fall', 'Spring'],
  },
];

/**
 * In-memory starter repository.
 * Replace this provider in CoursesModule with a PostgreSQL (Prisma/TypeORM) or DynamoDB
 * implementation once the database choice is finalized.
 */
@Injectable()
export class InMemoryCoursesRepository implements CoursesRepository {
  async findAll(department?: string): Promise<CourseSummary[]> {
    const filtered = department
      ? SAMPLE_COURSES.filter(
          (course) => course.department.toLowerCase() === department.toLowerCase(),
        )
      : SAMPLE_COURSES;

    return filtered.map(({ id, code, title, department: dept, credits, description }) => ({
      id,
      code,
      title,
      department: dept,
      credits,
      description,
    }));
  }

  async findByCode(code: string): Promise<CourseDetail | null> {
    const normalized = code.trim().toUpperCase();
    return SAMPLE_COURSES.find((course) => course.code.toUpperCase() === normalized) ?? null;
  }
}

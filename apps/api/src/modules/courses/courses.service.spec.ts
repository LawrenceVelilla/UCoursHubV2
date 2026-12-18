import { NotFoundException } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { InMemoryCoursesRepository } from './in-memory-courses.repository';

describe('CoursesService', () => {
  let service: CoursesService;

  beforeEach(() => {
    service = new CoursesService(new InMemoryCoursesRepository());
  });

  it('lists sample courses', async () => {
    const courses = await service.findAll();
    expect(courses.length).toBeGreaterThan(0);
    expect(courses.map((c) => c.code)).toContain('CS201');
  });

  it('returns course details including prereqs and coreqs', async () => {
    const course = await service.findByCode('cs201');
    expect(course.code).toBe('CS201');
    expect(course.prerequisites).toHaveLength(1);
    expect(course.corequisites).toHaveLength(1);
  });

  it('throws NotFoundException for an unknown course', async () => {
    await expect(service.findByCode('UNKNOWN999')).rejects.toThrow(NotFoundException);
  });
});

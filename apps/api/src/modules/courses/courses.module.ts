import { Module } from '@nestjs/common';
import { CoursesController } from './courses.controller';
import { COURSES_REPOSITORY } from './courses.repository';
import { CoursesService } from './courses.service';
import { InMemoryCoursesRepository } from './in-memory-courses.repository';

@Module({
  controllers: [CoursesController],
  providers: [
    CoursesService,
    {
      provide: COURSES_REPOSITORY,
      useClass: InMemoryCoursesRepository,
    },
  ],
  exports: [CoursesService],
})
export class CoursesModule {}

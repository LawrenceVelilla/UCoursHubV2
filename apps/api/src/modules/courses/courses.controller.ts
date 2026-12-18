import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CourseDetail, CourseSummary } from '@ucoursehub/shared';
import { CoursesService } from './courses.service';

@ApiTags('courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  @ApiOperation({ summary: 'List courses (optionally filtered by department)' })
  @ApiQuery({ name: 'department', required: false, example: 'CS' })
  findAll(@Query('department') department?: string): Promise<CourseSummary[]> {
    return this.coursesService.findAll(department);
  }

  @Get(':code')
  @ApiOperation({ summary: 'Get course details including prerequisites and corequisites' })
  findByCode(@Param('code') code: string): Promise<CourseDetail> {
    return this.coursesService.findByCode(code);
  }
}

import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Professor } from '@ucoursehub/shared';
import { ProfessorsService } from './professors.service';

@ApiTags('professors')
@Controller('professors')
export class ProfessorsController {
  constructor(private readonly professorsService: ProfessorsService) {}

  @Get()
  @ApiOperation({ summary: 'List professors and RateMyProfessors summaries' })
  @ApiQuery({ name: 'courseCode', required: false, example: 'CS201' })
  findAll(@Query('courseCode') courseCode?: string): Professor[] {
    return this.professorsService.findAll(courseCode);
  }
}

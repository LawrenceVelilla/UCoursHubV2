import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { RedditDiscussion } from '@ucoursehub/shared';
import { DiscussionsService } from './discussions.service';

@ApiTags('discussions')
@Controller('discussions')
export class DiscussionsController {
  constructor(private readonly discussionsService: DiscussionsService) {}

  @Get()
  @ApiOperation({ summary: 'List Reddit discussions aggregated for courses' })
  @ApiQuery({ name: 'courseCode', required: false, example: 'CS201' })
  findAll(@Query('courseCode') courseCode?: string): RedditDiscussion[] {
    return this.discussionsService.findByCourseCode(courseCode);
  }
}

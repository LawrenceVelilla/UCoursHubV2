import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Health check endpoint for local dev and AWS ALB/ECS probes' })
  check() {
    return {
      status: 'ok',
      service: 'ucoursehub-api',
      timestamp: new Date().toISOString(),
    };
  }
}

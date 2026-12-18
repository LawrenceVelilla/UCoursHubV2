import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module';
import { CoursesModule } from './modules/courses/courses.module';
import { DiscussionsModule } from './modules/discussions/discussions.module';
import { ProfessorsModule } from './modules/professors/professors.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../../.env', '.env'],
    }),
    HealthModule,
    CoursesModule,
    ProfessorsModule,
    DiscussionsModule,
  ],
})
export class AppModule {}

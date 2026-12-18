import { Injectable } from '@nestjs/common';
import { Professor } from '@ucoursehub/shared';

const SAMPLE_PROFESSORS: Professor[] = [
  {
    id: 'prof-ada-lovelace',
    fullName: 'Dr. Ada Lovelace',
    department: 'CS',
    courseCodes: ['CS101', 'CS201'],
    rateMyProfessor: {
      overallRating: 4.7,
      difficultyRating: 3.1,
      wouldTakeAgainPercent: 92,
      totalRatings: 48,
      topTags: ['Clear grading criteria', 'Helpful office hours', 'Engaging lectures'],
    },
  },
];

@Injectable()
export class ProfessorsService {
  findAll(courseCode?: string): Professor[] {
    if (!courseCode) {
      return SAMPLE_PROFESSORS;
    }
    const normalized = courseCode.trim().toUpperCase();
    return SAMPLE_PROFESSORS.filter((prof) =>
      prof.courseCodes.some((code) => code.toUpperCase() === normalized),
    );
  }
}

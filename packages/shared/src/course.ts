export type RequisiteType = 'PREREQUISITE' | 'COREQUISITE' | 'ANTIREQUISITE';

export interface CourseRequisite {
  courseCode: string;
  type: RequisiteType;
  minimumGrade?: string;
}

export interface CourseSummary {
  id: string;
  code: string;
  title: string;
  department: string;
  credits: number;
  description: string;
}

export interface CourseDetail extends CourseSummary {
  prerequisites: CourseRequisite[];
  corequisites: CourseRequisite[];
  antirequisites: CourseRequisite[];
  termsOffered: string[];
}

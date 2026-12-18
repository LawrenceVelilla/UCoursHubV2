import { Injectable } from '@nestjs/common';
import { RedditDiscussion } from '@ucoursehub/shared';

const SAMPLE_DISCUSSIONS: RedditDiscussion[] = [
  {
    id: 'reddit-sample-1',
    courseCode: 'CS201',
    subreddit: 'r/university',
    title: 'Tips for surviving CS201 Data Structures?',
    url: 'https://www.reddit.com/r/university/comments/sample1',
    upvotes: 64,
    commentCount: 23,
    postedAt: '2026-09-15T14:30:00.000Z',
    summary: 'Students recommend starting lab assignments early and reviewing recursion from CS101.',
    sentiment: 'positive',
  },
];

@Injectable()
export class DiscussionsService {
  findByCourseCode(courseCode?: string): RedditDiscussion[] {
    if (!courseCode) {
      return SAMPLE_DISCUSSIONS;
    }
    const normalized = courseCode.trim().toUpperCase();
    return SAMPLE_DISCUSSIONS.filter((item) => item.courseCode.toUpperCase() === normalized);
  }
}

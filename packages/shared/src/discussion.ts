export type DiscussionSentiment = 'positive' | 'neutral' | 'negative' | 'mixed';

export interface RedditDiscussion {
  id: string;
  courseCode: string;
  subreddit: string;
  title: string;
  url: string;
  upvotes: number;
  commentCount: number;
  postedAt: string;
  summary?: string;
  sentiment?: DiscussionSentiment;
}

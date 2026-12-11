export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web Development' | 'Machine Learning' | 'Algorithms & Data Structures';
  description: string;
  longDescription: string;
  technologies: string[];
  metrics?: { label: string; value: string }[];
  githubUrl: string;
  demoType: 'smartlib' | 'foodhub' | 'roadrisk' | 'cp';
  previewImage?: string;
  highlights: string[];
  imagePlaceholder: {
    bgGradient: string;
    icon: string;
    badge: string;
  };
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Frontend' | 'Database' | 'AI/ML' | 'CS Fundamentals' | 'Tools';
  level: string; // e.g. "Proficient", "Intermediate", "Advanced"
  iconName: string;
  description: string;
  tags?: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  score?: string;
  description: string;
  topics: string[];
  type: 'NPTEL' | 'Hackathon' | 'Academic';
}

export interface CodeforcesStats {
  handle: string;
  rating: number;
  maxRating: number;
  rank: string;
  maxRank: string;
  problemsSolved: number;
  contestsCount: number;
  contribution: number;
  accuracy: string;
  topicBreakdown: { topic: string; count: number; percentage: number }[];
  recentSubmissions: {
    problem: string;
    verdict: 'Accepted' | 'Wrong Answer' | 'Time Limit';
    difficulty: number;
    language: string;
    timeAgo: string;
  }[];
}

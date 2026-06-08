export interface ChallengeSubmission {
  student: string;
  username: string;
  dorm: number;
  votes: number;
  viralScore: number;
  submittedAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'Active' | 'Voting' | 'Completed' | 'Upcoming';
  submissions: number;
  totalVotes: number;
  deadline: string;
  prize: string;
  icon: string;
  topSubmissions: ChallengeSubmission[];
  participationRate: number;
  dormsParticipating: number;
}

export const challenges: Challenge[] = [
  {
    id: 'CH-001',
    title: 'BEST STREAM CLIP',
    description: 'Submit your most entertaining stream clip from this week. Judged on humor, skill, and entertainment value.',
    category: 'Streaming',
    status: 'Active',
    submissions: 87,
    totalVotes: 14230,
    deadline: '2026-06-12',
    prize: '500 Campus Points + Featured on Kai\'s Stream',
    icon: '🎬',
    topSubmissions: [
      { student: 'Jay Williams', username: 'FunnyJay', dorm: 1, votes: 3420, viralScore: 98, submittedAt: '2026-06-08' },
      { student: 'Devon Clarke', username: 'WClipz', dorm: 3, votes: 2890, viralScore: 95, submittedAt: '2026-06-08' },
      { student: 'Malik Thompson', username: 'MalikPlays', dorm: 1, votes: 2340, viralScore: 91, submittedAt: '2026-06-09' },
    ],
    participationRate: 72,
    dormsParticipating: 11,
  },
  {
    id: 'CH-002',
    title: 'BEST COLLABORATION',
    description: 'Create a collab stream with another Streamer U student. Best chemistry and entertainment wins.',
    category: 'Collaboration',
    status: 'Active',
    submissions: 64,
    totalVotes: 9870,
    deadline: '2026-06-14',
    prize: '750 Campus Points + Professor Mentorship Session',
    icon: '🤝',
    topSubmissions: [
      { student: 'Marcus Reid', username: 'IRLKing', dorm: 2, votes: 2100, viralScore: 96, submittedAt: '2026-06-07' },
      { student: 'Chris Evans', username: 'CampusComedian', dorm: 6, votes: 1870, viralScore: 93, submittedAt: '2026-06-08' },
      { student: 'Kendra Williams', username: 'KendraFit', dorm: 10, votes: 1540, viralScore: 89, submittedAt: '2026-06-09' },
    ],
    participationRate: 53,
    dormsParticipating: 10,
  },
  {
    id: 'CH-003',
    title: 'FUNNIEST MOMENT',
    description: 'Share your funniest unscripted moment from any content this month. Natural laughs only.',
    category: 'Comedy',
    status: 'Voting',
    submissions: 102,
    totalVotes: 22450,
    deadline: '2026-06-10',
    prize: '400 Campus Points + AMP Merch Package',
    icon: '😂',
    topSubmissions: [
      { student: 'Chris Evans', username: 'CampusComedian', dorm: 6, votes: 5230, viralScore: 99, submittedAt: '2026-06-05' },
      { student: 'Jay Williams', username: 'FunnyJay', dorm: 1, votes: 4890, viralScore: 97, submittedAt: '2026-06-05' },
      { student: 'Bryson Young', username: 'BrysonFunny', dorm: 6, votes: 3120, viralScore: 94, submittedAt: '2026-06-06' },
    ],
    participationRate: 85,
    dormsParticipating: 12,
  },
  {
    id: 'CH-004',
    title: 'BEST CAMPUS VLOG',
    description: 'Document your day at Streamer University. Best storytelling and cinematography wins.',
    category: 'IRL',
    status: 'Active',
    submissions: 45,
    totalVotes: 6780,
    deadline: '2026-06-15',
    prize: '600 Campus Points + Filming Equipment Grant',
    icon: '📹',
    topSubmissions: [
      { student: 'Jordan Davis', username: 'JordanIRL', dorm: 7, votes: 1890, viralScore: 92, submittedAt: '2026-06-08' },
      { student: 'Fatima Ali', username: 'FatimaVlog', dorm: 5, votes: 1230, viralScore: 88, submittedAt: '2026-06-08' },
      { student: 'Elijah Thomas', username: 'ElijahGrind', dorm: 2, votes: 980, viralScore: 85, submittedAt: '2026-06-09' },
    ],
    participationRate: 37,
    dormsParticipating: 9,
  },
  {
    id: 'CH-005',
    title: 'MOST IMPROVED CREATOR',
    description: 'Show your growth from week 1 to now. Judged by analytics improvement and content quality.',
    category: 'Growth',
    status: 'Active',
    submissions: 78,
    totalVotes: 11200,
    deadline: '2026-06-16',
    prize: '1000 Campus Points + Featured Spotlight',
    icon: '📈',
    topSubmissions: [
      { student: 'Rashad Evans', username: 'RashadFire', dorm: 5, votes: 2890, viralScore: 94, submittedAt: '2026-06-07' },
      { student: 'Isiah Reed', username: 'IsiahJokes', dorm: 6, votes: 2340, viralScore: 91, submittedAt: '2026-06-08' },
      { student: 'Candace Foster', username: 'CandaceFit', dorm: 10, votes: 1780, viralScore: 87, submittedAt: '2026-06-08' },
    ],
    participationRate: 65,
    dormsParticipating: 11,
  },
  {
    id: 'CH-006',
    title: 'BEST STREAM HIGHLIGHT',
    description: 'Compile your best stream moments into a 3-minute highlight reel. Editing and selection matter.',
    category: 'Streaming',
    status: 'Upcoming',
    submissions: 0,
    totalVotes: 0,
    deadline: '2026-06-20',
    prize: '500 Campus Points + Editor\'s Choice Trophy',
    icon: '⭐',
    topSubmissions: [],
    participationRate: 0,
    dormsParticipating: 0,
  },
  {
    id: 'CH-007',
    title: 'PROFESSOR\'S PET CHALLENGE',
    description: 'Impress any professor with a piece of content directly related to their course material.',
    category: 'Academic',
    status: 'Completed',
    submissions: 95,
    totalVotes: 18900,
    deadline: '2026-06-05',
    prize: '800 Campus Points + Grade Boost',
    icon: '🎓',
    topSubmissions: [
      { student: 'Simone Wright', username: 'SimoneTeaches', dorm: 9, votes: 4560, viralScore: 96, submittedAt: '2026-06-03' },
      { student: 'Lauren Hernandez', username: 'LaurenLearn', dorm: 9, votes: 3890, viralScore: 94, submittedAt: '2026-06-04' },
      { student: 'Zoe Harris', username: 'ZoeStudy', dorm: 9, votes: 2980, viralScore: 91, submittedAt: '2026-06-04' },
    ],
    participationRate: 79,
    dormsParticipating: 12,
  },
  {
    id: 'CH-008',
    title: 'VIRAL TWEET CHALLENGE',
    description: 'Post a tweet about your Streamer U experience. Highest organic engagement wins.',
    category: 'Social Media',
    status: 'Active',
    submissions: 115,
    totalVotes: 28900,
    deadline: '2026-06-13',
    prize: '300 Campus Points + Social Media Audit',
    icon: '🐦',
    topSubmissions: [
      { student: 'Devon Clarke', username: 'WClipz', dorm: 3, votes: 7230, viralScore: 99, submittedAt: '2026-06-06' },
      { student: 'Tyler Brooks', username: 'SpeedRunnerTV', dorm: 4, votes: 6120, viralScore: 97, submittedAt: '2026-06-07' },
      { student: 'Malik Thompson', username: 'MalikPlays', dorm: 1, votes: 4890, viralScore: 95, submittedAt: '2026-06-07' },
    ],
    participationRate: 95,
    dormsParticipating: 12,
  },
];

export interface Dorm {
  id: number;
  name: string;
  team: string;
  teamColor: string;
  capacity: number;
  residents: number;
  rankingScore: number;
  activityScore: number;
  challengeParticipation: number;
  wins: number;
  motto: string;
  dormLeader: string;
  amenities: string[];
  recentActivity: string[];
}

export const dorms: Dorm[] = [
  {
    id: 1, name: 'Cenat Hall', team: 'Team Red', teamColor: '#DC2626',
    capacity: 10, residents: 10, rankingScore: 9840, activityScore: 97,
    challengeParticipation: 100, wins: 8, motto: 'First to the top, last to leave.',
    dormLeader: 'FunnyJay', amenities: ['Studio Suite', 'Gaming Lab', 'Recording Booth'],
    recentActivity: ['Won Best Stream Challenge', 'FunnyJay hit 500K followers', 'Team meeting held'],
  },
  {
    id: 2, name: 'AMP Tower', team: 'Team Gold', teamColor: '#D97706',
    capacity: 10, residents: 10, rankingScore: 9210, activityScore: 94,
    challengeParticipation: 95, wins: 7, motto: 'Gold standard, gold results.',
    dormLeader: 'IRLKing', amenities: ['Content Studio', 'Green Screen Room', 'Podcast Booth'],
    recentActivity: ['IRLKing went viral on TikTok', 'Collab session with Dorm 1', '2nd place in Clip Battle'],
  },
  {
    id: 3, name: 'Viral Block', team: 'Team Black', teamColor: '#1F2937',
    capacity: 10, residents: 10, rankingScore: 8780, activityScore: 91,
    challengeParticipation: 90, wins: 5, motto: 'Every frame is content.',
    dormLeader: 'WClipz', amenities: ['Edit Suite', 'Camera Library', 'Color Grading Station'],
    recentActivity: ['WClipz won Best Clip award', 'Production workshop hosted', 'New equipment received'],
  },
  {
    id: 4, name: 'Speed House', team: 'Team White', teamColor: '#E5E7EB',
    capacity: 10, residents: 10, rankingScore: 8340, activityScore: 88,
    challengeParticipation: 88, wins: 4, motto: 'Fast content, faster growth.',
    dormLeader: 'SpeedRunnerTV', amenities: ['Gaming Arena', 'Controller Collection', 'High-Speed Network'],
    recentActivity: ['Speed tournament held', 'Submitted challenge on time', 'New PB broken'],
  },
  {
    id: 5, name: 'React Central', team: 'Team Blue', teamColor: '#2563EB',
    capacity: 10, residents: 10, rankingScore: 8120, activityScore: 86,
    challengeParticipation: 85, wins: 6, motto: 'Real reactions, real results.',
    dormLeader: 'CoachReacts', amenities: ['Reaction Studio', 'Monitor Wall', 'Soundproofed Suite'],
    recentActivity: ['Won Reaction Challenge', 'CoachReacts hit 1M views', 'Dorm ranking up 2 spots'],
  },
  {
    id: 6, name: 'Comedy Corner', team: 'Team Green', teamColor: '#16A34A',
    capacity: 10, residents: 10, rankingScore: 7890, activityScore: 83,
    challengeParticipation: 82, wins: 4, motto: 'If they\'re laughing, they\'re watching.',
    dormLeader: 'CampusComedian', amenities: ['Open Mic Stage', 'Laugh Track Studio', 'Improv Arena'],
    recentActivity: ['Comedy showcase held', 'CampusComedian went trending', 'Open mic session packed'],
  },
  {
    id: 7, name: 'IRL Grounds', team: 'Team Red', teamColor: '#DC2626',
    capacity: 10, residents: 10, rankingScore: 7640, activityScore: 80,
    challengeParticipation: 79, wins: 3, motto: 'Life is the content.',
    dormLeader: 'JordanIRL', amenities: ['Vlogging Kit Library', 'Mobile Rig Station', 'Editing Lab'],
    recentActivity: ['24-hour IRL stream completed', 'Collaboration with Dorm 2', 'New gear checkout system live'],
  },
  {
    id: 8, name: 'Beat Block', team: 'Team Gold', teamColor: '#D97706',
    capacity: 10, residents: 10, rankingScore: 7420, activityScore: 77,
    challengeParticipation: 76, wins: 3, motto: 'Every post is a track.',
    dormLeader: 'DariusBangs', amenities: ['Recording Studio', 'Beat Lab', 'Vinyl Collection Room'],
    recentActivity: ['Music challenge submission sent', 'DariusBangs released a track', 'Beat battle held'],
  },
  {
    id: 9, name: 'Scholar Hall', team: 'Team Black', teamColor: '#1F2937',
    capacity: 10, residents: 10, rankingScore: 7180, activityScore: 75,
    challengeParticipation: 73, wins: 2, motto: 'Knowledge is the platform.',
    dormLeader: 'SimoneTeaches', amenities: ['Research Library', 'Whiteboard Studio', 'Podcast Setup'],
    recentActivity: ['Education content challenge winner', 'Study group streaming session', 'SimoneTeaches hit 200K'],
  },
  {
    id: 10, name: 'Sports Dome', team: 'Team White', teamColor: '#E5E7EB',
    capacity: 10, residents: 10, rankingScore: 6940, activityScore: 72,
    challengeParticipation: 70, wins: 3, motto: 'Content is the championship.',
    dormLeader: 'NoahSports', amenities: ['Gym Access', 'Sports Analysis Room', 'Trophy Display Case'],
    recentActivity: ['Sports challenge submitted', 'NoahSports hit 300K followers', 'Training content series launched'],
  },
  {
    id: 11, name: 'Lifestyle Loft', team: 'Team Blue', teamColor: '#2563EB',
    capacity: 10, residents: 10, rankingScore: 6710, activityScore: 70,
    challengeParticipation: 68, wins: 2, motto: 'Live the brand, film the life.',
    dormLeader: 'KaylaVibes', amenities: ['Aesthetic Studio', 'Wardrobe Room', 'Photography Corner'],
    recentActivity: ['Lifestyle vlog challenge complete', 'KaylaVibes collab posted', 'Dorm aesthetics updated'],
  },
  {
    id: 12, name: 'Rookie Row', team: 'Team Green', teamColor: '#16A34A',
    capacity: 10, residents: 10, rankingScore: 6400, activityScore: 67,
    challengeParticipation: 65, wins: 1, motto: 'The journey starts here.',
    dormLeader: 'IzzyReacts', amenities: ['Beginner Gear Locker', 'Mentorship Room', 'Content Critique Studio'],
    recentActivity: ['First challenge submission sent', 'IzzyReacts improved 3 spots', 'Mentorship session with Agent00'],
  },
];

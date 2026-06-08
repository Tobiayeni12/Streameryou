export type CreatorType = 'Gaming' | 'IRL' | 'Comedy' | 'Reaction' | 'Sports' | 'Lifestyle' | 'Education' | 'Music';
export type StudentStatus = 'Active' | 'On Leave' | 'Probation' | 'Honor Roll';

export interface Student {
  id: string;
  name: string;
  username: string;
  creatorType: CreatorType;
  followers: number;
  dorm: number;
  team: string;
  status: StudentStatus;
  gpa: number;
  joinDate: string;
  bio: string;
  socialLinks: { platform: string; handle: string }[];
  achievements: string[];
  challengeScore: number;
  attendanceRate: number;
}

const teams = ['Team Red', 'Team Gold', 'Team Black', 'Team White', 'Team Blue', 'Team Green'];
const statuses: StudentStatus[] = ['Active', 'Active', 'Active', 'Active', 'Honor Roll', 'Honor Roll', 'On Leave', 'Probation'];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const rawStudents = [
  { name: 'Jay Williams', username: 'FunnyJay', type: 'Comedy' },
  { name: 'Marcus Reid', username: 'IRLKing', type: 'IRL' },
  { name: 'Devon Clarke', username: 'WClipz', type: 'Gaming' },
  { name: 'Tyler Brooks', username: 'SpeedRunnerTV', type: 'Gaming' },
  { name: 'Andre Johnson', username: 'CoachReacts', type: 'Reaction' },
  { name: 'Chris Evans', username: 'CampusComedian', type: 'Comedy' },
  { name: 'Malik Thompson', username: 'MalikPlays', type: 'Gaming' },
  { name: 'Jordan Davis', username: 'JordanIRL', type: 'IRL' },
  { name: 'Darius Brown', username: 'DariusBangs', type: 'Music' },
  { name: 'Kayla Rivers', username: 'KaylaVibes', type: 'Lifestyle' },
  { name: 'Simone Wright', username: 'SimoneTeaches', type: 'Education' },
  { name: 'Noah Carter', username: 'NoahSports', type: 'Sports' },
  { name: 'Isaiah King', username: 'IzzyReacts', type: 'Reaction' },
  { name: 'Destiny Moore', username: 'DestinyGames', type: 'Gaming' },
  { name: 'Elijah Thomas', username: 'ElijahGrind', type: 'IRL' },
  { name: 'Brianna Scott', username: 'BriLife', type: 'Lifestyle' },
  { name: 'Cameron Lee', username: 'CamClips', type: 'Comedy' },
  { name: 'Zoe Harris', username: 'ZoeStudy', type: 'Education' },
  { name: 'Xavier Martin', username: 'XavierFPS', type: 'Gaming' },
  { name: 'Aaliyah Jackson', username: 'AaliyahRnB', type: 'Music' },
  { name: 'Jaden Wilson', username: 'JadenBall', type: 'Sports' },
  { name: 'Naomi Lewis', username: 'NaomiReacts', type: 'Reaction' },
  { name: 'Caleb Robinson', username: 'CalebGames', type: 'Gaming' },
  { name: 'Jasmine Walker', username: 'JasmineLife', type: 'Lifestyle' },
  { name: 'Ethan Hall', username: 'EthanCoach', type: 'Sports' },
  { name: 'Aisha Allen', username: 'AishaVibes', type: 'Music' },
  { name: 'Bryson Young', username: 'BrysonFunny', type: 'Comedy' },
  { name: 'Lauren Hernandez', username: 'LaurenLearn', type: 'Education' },
  { name: 'Tre Anderson', username: 'TreStreet', type: 'IRL' },
  { name: 'Maya Taylor', username: 'MayaGlow', type: 'Lifestyle' },
  { name: 'Donovan White', username: 'DonovanFPS', type: 'Gaming' },
  { name: 'Camille Harris', username: 'CamilleArt', type: 'Lifestyle' },
  { name: 'Marcus Bell', username: 'MarcusBeats', type: 'Music' },
  { name: 'Tia Johnson', username: 'TiaCheer', type: 'Sports' },
  { name: 'Lance Davis', username: 'LanceReacts', type: 'Reaction' },
  { name: 'Sofia Martinez', username: 'SofiaLearn', type: 'Education' },
  { name: 'Deon Clark', username: 'DeonIRL', type: 'IRL' },
  { name: 'Priya Patel', username: 'PriyaLife', type: 'Lifestyle' },
  { name: 'Terrell James', username: 'TerrellFunny', type: 'Comedy' },
  { name: 'Keisha Robinson', username: 'KeishaRnB', type: 'Music' },
  { name: 'Blake Wilson', username: 'BlakeGames', type: 'Gaming' },
  { name: 'Nia Thomas', username: 'NiaTeach', type: 'Education' },
  { name: 'Jaylen Moore', username: 'JaylenBall', type: 'Sports' },
  { name: 'Amber Scott', username: 'AmberGlam', type: 'Lifestyle' },
  { name: 'Quincy Adams', username: 'QuincyClips', type: 'Reaction' },
  { name: 'Destiny Hill', username: 'DestinyHype', type: 'Comedy' },
  { name: 'Elias Green', username: 'EliasRPG', type: 'Gaming' },
  { name: 'Olivia Brown', username: 'OliviaCreate', type: 'Lifestyle' },
  { name: 'Marcus Davis', username: 'MarcusDunk', type: 'Sports' },
  { name: 'Fatima Ali', username: 'FatimaVlog', type: 'IRL' },
  { name: 'Devon Parker', username: 'DevonComic', type: 'Comedy' },
  { name: 'Jayla Brooks', username: 'JaylaBeat', type: 'Music' },
  { name: 'Evan Mitchell', username: 'EvanMeta', type: 'Gaming' },
  { name: 'Monique Turner', username: 'MoniqueScholar', type: 'Education' },
  { name: 'Andre Phillips', username: 'AndreWild', type: 'IRL' },
  { name: 'Tiana Campbell', username: 'TianaGlow', type: 'Lifestyle' },
  { name: 'Rashad Evans', username: 'RashadFire', type: 'Reaction' },
  { name: 'Imani Collins', username: 'ImaniSings', type: 'Music' },
  { name: 'Darius Ward', username: 'DariusTech', type: 'Gaming' },
  { name: 'Alexis Foster', username: 'AlexisFit', type: 'Sports' },
  { name: 'Brandon Gray', username: 'BrandonHaha', type: 'Comedy' },
  { name: 'Zara Howard', username: 'ZaraStyle', type: 'Lifestyle' },
  { name: 'Kendrick Price', username: 'KendrickReacts', type: 'Reaction' },
  { name: 'Shanice Long', username: 'ShaniceStar', type: 'Music' },
  { name: 'Victor Barnes', username: 'VictorFPS', type: 'Gaming' },
  { name: 'Tamara Ross', username: 'TamaraTeach', type: 'Education' },
  { name: 'Jerome Cook', username: 'JeromeStreet', type: 'IRL' },
  { name: 'Ciara Morgan', username: 'CiaraFit', type: 'Sports' },
  { name: 'Isiah Reed', username: 'IsiahJokes', type: 'Comedy' },
  { name: 'Dominique Bell', username: 'DominiqueLife', type: 'Lifestyle' },
  { name: 'Rodney Sanders', username: 'RodneyReacts', type: 'Reaction' },
  { name: 'Tamika Griffin', username: 'TamikaBeats', type: 'Music' },
  { name: 'Deon Watson', username: 'DeonGames', type: 'Gaming' },
  { name: 'Felicia Bryant', username: 'FeliciaLearn', type: 'Education' },
  { name: 'Troy Jenkins', username: 'TroyIRL', type: 'IRL' },
  { name: 'Alicia Powell', username: 'AliciaGlow', type: 'Lifestyle' },
  { name: 'Leroy Coleman', username: 'LeroySports', type: 'Sports' },
  { name: 'Vanessa Perry', username: 'VanessaReacts', type: 'Reaction' },
  { name: 'Tyrone Russell', username: 'TyroneFunny', type: 'Comedy' },
  { name: 'Denise Henderson', username: 'DeniseSings', type: 'Music' },
  { name: 'Curtis Patterson', username: 'CurtisWins', type: 'Gaming' },
  { name: 'Monique Simmons', username: 'MoniqueVibes', type: 'Lifestyle' },
  { name: 'Reggie Alexander', username: 'ReggieCoach', type: 'Sports' },
  { name: 'Keisha Washington', username: 'KeishaLearn', type: 'Education' },
  { name: 'Lamar Hamilton', username: 'LamarClips', type: 'Reaction' },
  { name: 'Tasha Brooks', username: 'TashaLife', type: 'Lifestyle' },
  { name: 'Marques Young', username: 'MarquesGame', type: 'Gaming' },
  { name: 'Portia Jones', username: 'PortiaVibes', type: 'Music' },
  { name: 'Damien Thompson', username: 'DamienStreet', type: 'IRL' },
  { name: 'Kendra Williams', username: 'KendraFit', type: 'Sports' },
  { name: 'Cornell Davis', username: 'CornellLaughs', type: 'Comedy' },
  { name: 'Nadia Jackson', username: 'NadiaLearn', type: 'Education' },
  { name: 'Deontae Harris', username: 'DeontaeReacts', type: 'Reaction' },
  { name: 'Serena Martin', username: 'SerenaGlow', type: 'Lifestyle' },
  { name: 'Jermaine Lee', username: 'JermaineBeats', type: 'Music' },
  { name: 'Crystal Wilson', username: 'CrystalGames', type: 'Gaming' },
  { name: 'Dwayne Scott', username: 'DwayneCoach', type: 'Sports' },
  { name: 'Yvonne Clark', username: 'YvonneTeach', type: 'Education' },
  { name: 'Brandon Lewis', username: 'BrandonWild', type: 'IRL' },
  { name: 'Simone White', username: 'SimoneReacts', type: 'Reaction' },
  { name: 'Antoine Hall', username: 'AntoineJokes', type: 'Comedy' },
  { name: 'Kezia Allen', username: 'KeziaStyle', type: 'Lifestyle' },
  { name: 'Jerrod Young', username: 'JerrodFPS', type: 'Gaming' },
  { name: 'Latasha Brown', username: 'LatashaSings', type: 'Music' },
  { name: 'Micah Parker', username: 'MicahDunk', type: 'Sports' },
  { name: 'Deja Brooks', username: 'DejaLearn', type: 'Education' },
  { name: 'Cedric Mitchell', username: 'CedricStreet', type: 'IRL' },
  { name: 'Tiffany Turner', username: 'TiffanyGlow', type: 'Lifestyle' },
  { name: 'Nathaniel Phillips', username: 'NathanielReacts', type: 'Reaction' },
  { name: 'Raven Campbell', username: 'RavenBeats', type: 'Music' },
  { name: 'Orlando Evans', username: 'OrlandoGames', type: 'Gaming' },
  { name: 'Candace Collins', username: 'CandaceFit', type: 'Sports' },
  { name: 'Shelton Ward', username: 'SheltonFunny', type: 'Comedy' },
  { name: 'Vanity Foster', username: 'VanityVibes', type: 'Lifestyle' },
];

const achievements = [
  'Top Streamer Week 3', 'Challenge Winner', 'Most Improved', 'Perfect Attendance',
  'Viral Clip Award', 'Best Collaboration', 'Dorm MVP', 'Team Leader',
  'Professor\'s Choice', 'Community Favorite', '100K Milestone', 'Rising Star'
];

const bios = [
  'Campus content creator with a vision to dominate the streaming world.',
  'From the dorm room to the main stage — just getting started.',
  'Building my brand one stream at a time.',
  'Streamer University changed my life. Full send every day.',
  'Here to learn, grow, and go viral.',
  'Consistency is the key. Streamer U is the door.',
  'Turning passion into profession at the most elite creator academy.',
];

let seed = 42;
function seededRand(min: number, max: number): number {
  seed = (seed * 1664525 + 1013904223) & 0xffffffff;
  const normalized = (seed >>> 0) / 0xffffffff;
  return Math.floor(normalized * (max - min + 1)) + min;
}
function seededPick<T>(arr: T[]): T {
  seed = (seed * 1664525 + 1013904223) & 0xffffffff;
  const idx = (seed >>> 0) % arr.length;
  return arr[idx];
}

export const students: Student[] = rawStudents.map((s, i) => {
  const dormNum = Math.floor(i / 10) + 1;
  const teamIdx = Math.floor(i / 20);
  return {
    id: `STU-${String(i + 1).padStart(3, '0')}`,
    name: s.name,
    username: s.username,
    creatorType: s.type as CreatorType,
    followers: seededRand(5000, 2500000),
    dorm: dormNum > 12 ? 12 : dormNum,
    team: teams[teamIdx % teams.length],
    status: seededPick(statuses),
    gpa: parseFloat((seededRand(25, 40) / 10).toFixed(1)),
    joinDate: '2026-01-15',
    bio: seededPick(bios),
    socialLinks: [
      { platform: 'Twitch', handle: s.username },
      { platform: 'TikTok', handle: `@${s.username.toLowerCase()}` },
    ],
    achievements: [seededPick(achievements), seededPick(achievements)].filter((v, i, a) => a.indexOf(v) === i),
    challengeScore: seededRand(200, 9800),
    attendanceRate: seededRand(75, 100),
  };
});

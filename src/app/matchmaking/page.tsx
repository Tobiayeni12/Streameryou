'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { Zap, RefreshCw, Heart, Users, TrendingUp, Star } from 'lucide-react';

interface Match {
  student1: { username: string; type: string; followers: string };
  student2: { username: string; type: string; followers: string };
  compatibility: number;
  personalityMatch: number;
  audienceOverlap: number;
  contentCompatibility: number;
  collaborationPotential: number;
  viralPotential: number;
  reason: string;
  suggestedCollab: string;
}

const allMatches: Match[] = [
  {
    student1: { username: 'FunnyJay', type: 'Comedy', followers: '1.2M' },
    student2: { username: 'CampusComedian', type: 'Comedy', followers: '890K' },
    compatibility: 96,
    personalityMatch: 98,
    audienceOverlap: 94,
    contentCompatibility: 97,
    collaborationPotential: 95,
    viralPotential: 99,
    reason: 'Both bring electric comedic energy. Jay\'s improvisational style complements Comedian\'s scripted setups perfectly.',
    suggestedCollab: 'Dual comedy stream: campus prank battle',
  },
  {
    student1: { username: 'IRLKing', type: 'IRL', followers: '2.3M' },
    student2: { username: 'JordanIRL', type: 'IRL', followers: '780K' },
    compatibility: 94,
    personalityMatch: 91,
    audienceOverlap: 96,
    contentCompatibility: 93,
    collaborationPotential: 94,
    viralPotential: 96,
    reason: 'Shared IRL niche creates complementary audience crossover. Jordan\'s local knowledge + IRLKing\'s production skills = viral potential.',
    suggestedCollab: '24-hour campus IRL marathon stream',
  },
  {
    student1: { username: 'WClipz', type: 'Gaming', followers: '1.5M' },
    student2: { username: 'SpeedRunnerTV', type: 'Gaming', followers: '920K' },
    compatibility: 92,
    personalityMatch: 89,
    audienceOverlap: 94,
    contentCompatibility: 95,
    collaborationPotential: 91,
    viralPotential: 93,
    reason: 'Different gaming styles create interesting contrast. WClipz\'s competitive edge + SpeedRunner\'s precision = compelling collab content.',
    suggestedCollab: 'Gaming Olympics: who can complete challenge first',
  },
  {
    student1: { username: 'CoachReacts', type: 'Reaction', followers: '1.1M' },
    student2: { username: 'IzzyReacts', type: 'Reaction', followers: '540K' },
    compatibility: 90,
    personalityMatch: 88,
    audienceOverlap: 92,
    contentCompatibility: 90,
    collaborationPotential: 89,
    viralPotential: 91,
    reason: 'Reaction specialists who can create "reaction to reaction" content that performs extremely well algorithmically.',
    suggestedCollab: 'React off: who can get the most genuine reactions',
  },
  {
    student1: { username: 'DariusBangs', type: 'Music', followers: '890K' },
    student2: { username: 'AaliyahRnB', type: 'Music', followers: '1.2M' },
    compatibility: 95,
    personalityMatch: 97,
    audienceOverlap: 93,
    contentCompatibility: 96,
    collaborationPotential: 94,
    viralPotential: 97,
    reason: 'Music duo with complementary styles. Darius\'s production meets Aaliyah\'s vocals for potential chart-worthy content.',
    suggestedCollab: 'Campus music studio: original track creation stream',
  },
  {
    student1: { username: 'KaylaVibes', type: 'Lifestyle', followers: '1.8M' },
    student2: { username: 'BriLife', type: 'Lifestyle', followers: '1.1M' },
    compatibility: 93,
    personalityMatch: 95,
    audienceOverlap: 91,
    contentCompatibility: 94,
    collaborationPotential: 93,
    viralPotential: 94,
    reason: 'Both are lifestyle powerhouses with overlapping female demographics. Together they can dominate the campus lifestyle niche.',
    suggestedCollab: 'Streamer U day-in-the-life dual vlog',
  },
  {
    student1: { username: 'SimoneTeaches', type: 'Education', followers: '560K' },
    student2: { username: 'ZoeStudy', type: 'Education', followers: '430K' },
    compatibility: 88,
    personalityMatch: 90,
    audienceOverlap: 88,
    contentCompatibility: 87,
    collaborationPotential: 88,
    viralPotential: 86,
    reason: 'Education creators who can pool knowledge for comprehensive content. Different subjects create complementary expertise.',
    suggestedCollab: 'Creator masterclass series: 2-person education stream',
  },
  {
    student1: { username: 'NoahSports', type: 'Sports', followers: '980K' },
    student2: { username: 'JadenBall', type: 'Sports', followers: '1.4M' },
    compatibility: 91,
    personalityMatch: 87,
    audienceOverlap: 93,
    contentCompatibility: 92,
    collaborationPotential: 90,
    viralPotential: 93,
    reason: 'Sports duo that can create competitive on-campus challenges. High crossover audience and similar energy levels.',
    suggestedCollab: 'Campus sports challenge: 1v1 competition series',
  },
];

function ScoreBar({ value, color = '#F4B400' }: { value: number; color?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
        <div
          className="h-full rounded transition-all duration-1000"
          style={{
            width: `${value}%`,
            background: value >= 90 ? `linear-gradient(90deg, ${color}, #FFD700)` : color,
          }}
        />
      </div>
      <span className="text-xs font-bold w-8 text-right" style={{ color, fontFamily: 'IBM Plex Mono, monospace' }}>
        {value}%
      </span>
    </div>
  );
}

export default function MatchmakingPage() {
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [visibleMatches, setVisibleMatches] = useState<Match[]>([]);

  function generateMatches() {
    setLoading(true);
    setGenerated(false);
    setVisibleMatches([]);
    setTimeout(() => {
      setLoading(false);
      setGenerated(true);
      // Stagger match reveals
      allMatches.forEach((match, i) => {
        setTimeout(() => {
          setVisibleMatches((prev) => [...prev, match]);
        }, i * 200);
      });
    }, 1800);
  }

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            CREATOR CHEMISTRY ENGINE
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; AI-POWERED COLLABORATION MATCHING SYSTEM &nbsp;|&nbsp; CLASS OF 2026
          </div>
        </div>

        {/* System intro panel */}
        <TerminalPanel title="CREATOR_CHEMISTRY_ENGINE" subtitle="v2.6.0 ONLINE">
          <div className="flex items-center justify-between">
            <div className="space-y-2 text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
              <div style={{ color: '#F4B400' }}>&gt; ANALYZING 120 STUDENT PROFILES...</div>
              <div style={{ color: '#F4B400' }}>&gt; CROSS-REFERENCING CONTENT STYLES...</div>
              <div style={{ color: '#F4B400' }}>&gt; CALCULATING AUDIENCE OVERLAP MATRICES...</div>
              <div style={{ color: '#F4B400' }}>&gt; VIRAL POTENTIAL PREDICTION MODEL: READY</div>
              <div style={{ color: 'rgba(247,242,232,0.6)' }}>
                System analyzes personality, audience demographics, content style, and engagement patterns to generate optimal collaboration pairings.
              </div>
            </div>
            <button
              onClick={generateMatches}
              disabled={loading}
              className="ml-8 px-8 py-4 text-sm font-bold tracking-widest transition-all duration-200 flex items-center gap-3 shrink-0"
              style={{
                backgroundColor: loading ? '#D89A00' : '#F4B400',
                color: '#3D000D',
                fontFamily: 'IBM Plex Mono, monospace',
                border: '2px solid #D89A00',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  ANALYZING...
                </>
              ) : (
                <>
                  <Zap size={16} />
                  [ GENERATE COLLABORATIONS {'>'} ]
                </>
              )}
            </button>
          </div>
        </TerminalPanel>

        {/* Loading state */}
        {loading && (
          <TerminalPanel title="PROCESSING" subtitle="analyzing profiles">
            <div className="space-y-3">
              {['Personality analysis', 'Audience overlap calculation', 'Content style matching', 'Viral potential scoring', 'Generating optimal pairings'].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: '#F4B400', animationDelay: `${i * 0.3}s` }}
                  />
                  <span className="text-xs" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                    {step}...
                  </span>
                </div>
              ))}
            </div>
          </TerminalPanel>
        )}

        {/* Results */}
        {generated && (
          <div className="grid grid-cols-3 gap-6">
            {/* Match cards */}
            <div className="col-span-2 space-y-4">
              <div
                className="text-xs font-bold tracking-widest p-3"
                style={{ color: '#4ade80', backgroundColor: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)', fontFamily: 'IBM Plex Mono, monospace' }}
              >
                ✓ {visibleMatches.length} OPTIMAL PAIRINGS IDENTIFIED &nbsp;|&nbsp; CLICK ANY MATCH FOR FULL ANALYSIS
              </div>

              {visibleMatches.map((match, i) => (
                <div
                  key={i}
                  className="cursor-pointer transition-all duration-200"
                  onClick={() => setSelectedMatch(match === selectedMatch ? null : match)}
                  style={{
                    backgroundColor: selectedMatch === match ? 'rgba(244,180,0,0.1)' : '#7A0019',
                    border: `2px solid ${selectedMatch === match ? '#F4B400' : 'rgba(244,180,0,0.3)'}`,
                    animation: 'fadeIn 0.3s ease forwards',
                  }}
                >
                  <div className="p-5">
                    <div className="flex items-center gap-4">
                      {/* Student 1 */}
                      <div className="flex-1 text-center">
                        <div
                          className="w-14 h-14 rounded-sm flex items-center justify-center text-2xl font-black mx-auto mb-2"
                          style={{ backgroundColor: '#5C0013', border: '2px solid #F4B400', color: '#F4B400', fontFamily: 'Cinzel, serif' }}
                        >
                          {match.student1.username.charAt(0)}
                        </div>
                        <div className="text-sm font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                          {match.student1.username}
                        </div>
                        <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>
                          {match.student1.type} · {match.student1.followers}
                        </div>
                      </div>

                      {/* Plus & Score */}
                      <div className="text-center px-4">
                        <div className="text-3xl mb-1" style={{ color: '#F4B400' }}>+</div>
                        <div
                          className="text-3xl font-black"
                          style={{ color: match.compatibility >= 95 ? '#FFD700' : '#F4B400', fontFamily: 'Cinzel, serif' }}
                        >
                          {match.compatibility}%
                        </div>
                        <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                          COMPATIBILITY
                        </div>
                      </div>

                      {/* Student 2 */}
                      <div className="flex-1 text-center">
                        <div
                          className="w-14 h-14 rounded-sm flex items-center justify-center text-2xl font-black mx-auto mb-2"
                          style={{ backgroundColor: '#5C0013', border: '2px solid #F4B400', color: '#F4B400', fontFamily: 'Cinzel, serif' }}
                        >
                          {match.student2.username.charAt(0)}
                        </div>
                        <div className="text-sm font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                          {match.student2.username}
                        </div>
                        <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>
                          {match.student2.type} · {match.student2.followers}
                        </div>
                      </div>
                    </div>

                    {selectedMatch === match && (
                      <div className="mt-5 pt-5" style={{ borderTop: '1px solid rgba(244,180,0,0.3)' }}>
                        <div className="text-xs italic mb-4" style={{ color: 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}>
                          &gt; {match.reason}
                        </div>
                        <div className="space-y-3">
                          {[
                            { label: 'PERSONALITY MATCH', value: match.personalityMatch, icon: <Heart size={12} /> },
                            { label: 'AUDIENCE OVERLAP', value: match.audienceOverlap, icon: <Users size={12} /> },
                            { label: 'CONTENT COMPATIBILITY', value: match.contentCompatibility, icon: <Star size={12} /> },
                            { label: 'COLLAB POTENTIAL', value: match.collaborationPotential, icon: <Zap size={12} /> },
                            { label: 'VIRAL POTENTIAL', value: match.viralPotential, icon: <TrendingUp size={12} /> },
                          ].map((metric) => (
                            <div key={metric.label} className="flex items-center gap-3">
                              <div className="flex items-center gap-2 w-48">
                                <span style={{ color: '#F4B400' }}>{metric.icon}</span>
                                <span className="text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                                  {metric.label}
                                </span>
                              </div>
                              <ScoreBar value={metric.value} />
                            </div>
                          ))}
                        </div>
                        <div
                          className="mt-4 p-3 flex items-center gap-3"
                          style={{ backgroundColor: 'rgba(244,180,0,0.1)', border: '1px solid rgba(244,180,0,0.4)' }}
                        >
                          <Zap size={16} style={{ color: '#F4B400' }} />
                          <div>
                            <div className="text-xs tracking-widest mb-0.5" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                              SUGGESTED COLLABORATION
                            </div>
                            <div className="text-sm font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                              {match.suggestedCollab}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Stats sidebar */}
            <div className="space-y-4">
              <TerminalPanel title="ENGINE_STATS" subtitle="session results">
                <div className="space-y-4">
                  {[
                    { label: 'MATCHES GENERATED', value: allMatches.length },
                    { label: 'AVG COMPATIBILITY', value: `${Math.round(allMatches.reduce((a, m) => a + m.compatibility, 0) / allMatches.length)}%` },
                    { label: 'HIGH POTENTIAL PAIRS', value: allMatches.filter((m) => m.compatibility >= 93).length },
                    { label: 'VIRAL PREDICTIONS', value: allMatches.filter((m) => m.viralPotential >= 95).length },
                  ].map((stat) => (
                    <div key={stat.label} className="flex justify-between py-2 border-b" style={{ borderColor: 'rgba(244,180,0,0.2)' }}>
                      <span className="text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>{stat.label}</span>
                      <span className="text-sm font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </TerminalPanel>

              <TerminalPanel title="TOP_PAIRING" subtitle="highest score">
                {visibleMatches.length > 0 && (() => {
                  const top = [...allMatches].sort((a, b) => b.compatibility - a.compatibility)[0];
                  return (
                    <div className="text-center py-4">
                      <div
                        className="text-4xl font-black mb-2"
                        style={{ color: '#F4B400', fontFamily: 'Cinzel, serif', textShadow: '0 0 20px rgba(244,180,0,0.5)' }}
                      >
                        {top.compatibility}%
                      </div>
                      <div className="text-sm font-bold mb-1" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                        {top.student1.username} × {top.student2.username}
                      </div>
                      <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                        HIGHEST COMPATIBILITY
                      </div>
                    </div>
                  );
                })()}
              </TerminalPanel>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!generated && !loading && (
          <div
            className="text-center py-20"
            style={{ border: '2px dashed rgba(244,180,0,0.3)', backgroundColor: '#7A0019' }}
          >
            <Zap size={48} className="mx-auto mb-4" style={{ color: 'rgba(244,180,0,0.3)' }} />
            <div className="text-lg font-bold mb-2" style={{ color: 'rgba(244,180,0,0.5)', fontFamily: 'Cinzel, serif' }}>
              AWAITING COMMAND
            </div>
            <div className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
              Click &ldquo;GENERATE COLLABORATIONS&rdquo; to run the matching engine
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

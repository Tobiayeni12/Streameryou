'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { challenges } from '@/data/challenges';
import { Trophy, Users, Star, Clock, Flame } from 'lucide-react';

const statusColors: Record<string, string> = {
  Active: '#4ade80',
  Voting: '#F4B400',
  Completed: 'rgba(247,242,232,0.4)',
  Upcoming: '#60a5fa',
};

const statusBg: Record<string, string> = {
  Active: 'rgba(74,222,128,0.1)',
  Voting: 'rgba(244,180,0,0.1)',
  Completed: 'rgba(247,242,232,0.05)',
  Upcoming: 'rgba(96,165,250,0.1)',
};

export default function ChallengesPage() {
  const [selected, setSelected] = useState(challenges[0]);

  const active = challenges.filter((c) => c.status === 'Active' || c.status === 'Voting');
  const upcoming = challenges.filter((c) => c.status === 'Upcoming');
  const completed = challenges.filter((c) => c.status === 'Completed');

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            CHALLENGE CENTER
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; {active.length} ACTIVE &nbsp;|&nbsp; {upcoming.length} UPCOMING &nbsp;|&nbsp; {completed.length} COMPLETED
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'TOTAL_SUBMISSIONS', value: challenges.reduce((a, c) => a + c.submissions, 0).toLocaleString(), icon: <Trophy size={16} /> },
            { label: 'TOTAL_VOTES', value: (challenges.reduce((a, c) => a + c.totalVotes, 0) / 1000).toFixed(0) + 'K', icon: <Star size={16} /> },
            { label: 'AVG_PARTICIPATION', value: `${Math.round(challenges.reduce((a, c) => a + c.participationRate, 0) / challenges.length)}%`, icon: <Users size={16} /> },
            { label: 'ACTIVE_DORMS', value: Math.max(...challenges.map((c) => c.dormsParticipating)), icon: <Flame size={16} /> },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4"
              style={{ backgroundColor: '#7A0019', border: '2px solid #F4B400' }}
            >
              <div className="flex justify-between mb-2">
                <span className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>{stat.label}</span>
                <span style={{ color: '#F4B400' }}>{stat.icon}</span>
              </div>
              <div className="text-2xl font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Challenge list */}
          <div className="space-y-2">
            {challenges.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className="w-full text-left p-4 transition-all"
                style={{
                  backgroundColor: selected.id === c.id ? '#F4B400' : '#7A0019',
                  border: `2px solid ${selected.id === c.id ? '#D89A00' : 'rgba(244,180,0,0.3)'}`,
                }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{c.icon}</span>
                  <div className="flex-1">
                    <div
                      className="text-xs font-bold tracking-wider mb-1"
                      style={{ color: selected.id === c.id ? '#3D000D' : '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
                    >
                      {c.title}
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs px-1.5 py-0.5"
                        style={{
                          backgroundColor: selected.id === c.id ? 'rgba(61,0,13,0.2)' : statusBg[c.status],
                          color: selected.id === c.id ? '#3D000D' : statusColors[c.status],
                          border: `1px solid ${selected.id === c.id ? 'rgba(61,0,13,0.3)' : statusColors[c.status] + '40'}`,
                          fontFamily: 'IBM Plex Mono, monospace',
                        }}
                      >
                        {c.status.toUpperCase()}
                      </span>
                      <span
                        className="text-xs"
                        style={{ color: selected.id === c.id ? 'rgba(61,0,13,0.6)' : 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}
                      >
                        {c.submissions} entries
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Challenge Detail */}
          <div className="col-span-2 space-y-4">
            {/* Header */}
            <div
              className="p-6"
              style={{ backgroundColor: '#7A0019', border: '3px solid #F4B400' }}
            >
              <div className="flex items-start gap-4">
                <span className="text-5xl">{selected.icon}</span>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2
                        className="text-2xl font-black tracking-wider mb-2"
                        style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}
                      >
                        {selected.title}
                      </h2>
                      <div
                        className="text-xs px-2 py-1 inline-block mb-3"
                        style={{
                          backgroundColor: statusBg[selected.status],
                          color: statusColors[selected.status],
                          border: `1px solid ${statusColors[selected.status]}60`,
                          fontFamily: 'IBM Plex Mono, monospace',
                        }}
                      >
                        {selected.status.toUpperCase()} &nbsp;·&nbsp; {selected.category}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs" style={{ color: 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    {selected.description}
                  </p>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-4 gap-4 mt-6">
                {[
                  { label: 'SUBMISSIONS', value: selected.submissions },
                  { label: 'TOTAL VOTES', value: selected.totalVotes.toLocaleString() },
                  { label: 'PARTICIPATION', value: `${selected.participationRate}%` },
                  { label: 'DORMS IN', value: selected.dormsParticipating },
                ].map((m) => (
                  <div key={m.label} className="text-center p-3" style={{ backgroundColor: '#5C0013', border: '1px solid rgba(244,180,0,0.3)' }}>
                    <div className="text-xl font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{m.value}</div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prize */}
            <div
              className="p-4 flex items-center gap-4"
              style={{ backgroundColor: 'rgba(244,180,0,0.1)', border: '2px solid rgba(244,180,0,0.5)' }}
            >
              <Trophy size={24} style={{ color: '#F4B400' }} />
              <div>
                <div className="text-xs tracking-widest mb-1" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>PRIZE</div>
                <div className="text-sm font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>{selected.prize}</div>
              </div>
              <div className="ml-auto flex items-center gap-2 text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                <Clock size={12} />
                DEADLINE: {selected.deadline}
              </div>
            </div>

            {/* Leaderboard */}
            {selected.topSubmissions.length > 0 && (
              <TerminalPanel title="TOP_SUBMISSIONS" subtitle="ranked by votes">
                <div className="space-y-3">
                  {selected.topSubmissions.map((sub, i) => (
                    <div
                      key={i}
                      className="p-4"
                      style={{
                        backgroundColor: i === 0 ? 'rgba(244,180,0,0.15)' : '#5C0013',
                        border: `2px solid ${i === 0 ? 'rgba(244,180,0,0.5)' : 'rgba(244,180,0,0.2)'}`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span
                            className="text-xl font-black"
                            style={{ color: i === 0 ? '#F4B400' : 'rgba(247,242,232,0.4)', fontFamily: 'Cinzel, serif' }}
                          >
                            #{i + 1}
                          </span>
                          <div>
                            <div className="font-bold text-sm" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                              {sub.username}
                            </div>
                            <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>
                              {sub.student} &nbsp;·&nbsp; Dorm {sub.dorm}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-black text-lg" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                            {sub.votes.toLocaleString()}
                          </div>
                          <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>votes</div>
                        </div>
                      </div>
                      {/* Viral score bar */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>VIRAL SCORE</span>
                        <div className="flex-1 h-2 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                          <div
                            className="h-full rounded"
                            style={{ width: `${sub.viralScore}%`, background: 'linear-gradient(90deg, #F4B400, #FFD700)' }}
                          />
                        </div>
                        <span className="text-xs font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                          {sub.viralScore}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </TerminalPanel>
            )}

            {selected.topSubmissions.length === 0 && (
              <TerminalPanel title="SUBMISSIONS" subtitle="not yet open">
                <div className="text-center py-8" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  <div className="text-2xl mb-2">⏳</div>
                  <div className="text-xs">Challenge opens on {selected.deadline}</div>
                </div>
              </TerminalPanel>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

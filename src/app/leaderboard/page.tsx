'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { students } from '@/data/students';
import { dorms } from '@/data/dorms';
import { professors } from '@/data/professors';

type Tab = 'students' | 'dorms' | 'professors' | 'creators';

const creatorTypeRankings = [
  { type: 'Gaming', count: 18, avgScore: 6890, topStudent: 'WClipz' },
  { type: 'IRL', count: 14, avgScore: 6540, topStudent: 'IRLKing' },
  { type: 'Comedy', count: 15, avgScore: 7120, topStudent: 'FunnyJay' },
  { type: 'Reaction', count: 13, avgScore: 6230, topStudent: 'CoachReacts' },
  { type: 'Sports', count: 10, avgScore: 5890, topStudent: 'NoahSports' },
  { type: 'Lifestyle', count: 16, avgScore: 5640, topStudent: 'KaylaVibes' },
  { type: 'Education', count: 11, avgScore: 6010, topStudent: 'SimoneTeaches' },
  { type: 'Music', count: 12, avgScore: 5780, topStudent: 'DariusBangs' },
];

const medal = (rank: number) => {
  if (rank === 1) return { icon: '🥇', color: '#F4B400' };
  if (rank === 2) return { icon: '🥈', color: '#C0C0C0' };
  if (rank === 3) return { icon: '🥉', color: '#CD7F32' };
  return { icon: `#${rank}`, color: 'rgba(247,242,232,0.4)' };
};

export default function LeaderboardPage() {
  const [tab, setTab] = useState<Tab>('students');

  const sortedStudents = [...students].sort((a, b) => b.challengeScore - a.challengeScore).slice(0, 20);
  const sortedDorms = [...dorms].sort((a, b) => b.rankingScore - a.rankingScore);
  const sortedProfs = [...professors].sort((a, b) => b.sessionsCompleted - a.sessionsCompleted).slice(0, 15);

  const tabs: { key: Tab; label: string }[] = [
    { key: 'students', label: 'TOP STUDENTS' },
    { key: 'dorms', label: 'DORM RANKINGS' },
    { key: 'professors', label: 'TOP PROFESSORS' },
    { key: 'creators', label: 'BY CREATOR TYPE' },
  ];

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            LEADERBOARD SYSTEM
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; UNIVERSITY-WIDE RANKINGS &nbsp;|&nbsp; WEEK 8 &nbsp;|&nbsp; LIVE DATA
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="px-4 py-2 text-xs font-bold tracking-widest transition-all"
              style={{
                backgroundColor: tab === t.key ? '#F4B400' : '#7A0019',
                color: tab === t.key ? '#3D000D' : 'rgba(247,242,232,0.7)',
                border: `2px solid ${tab === t.key ? '#D89A00' : 'rgba(244,180,0,0.3)'}`,
                fontFamily: 'IBM Plex Mono, monospace',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        {tab === 'students' && (
          <div className="flex items-end justify-center gap-6 py-4">
            {/* 2nd */}
            <div className="text-center">
              <div
                className="w-20 h-24 flex items-end justify-center pb-3 mb-2"
                style={{ backgroundColor: '#7A0019', border: '2px solid rgba(192,192,192,0.5)' }}
              >
                <span className="text-3xl font-black" style={{ color: '#C0C0C0', fontFamily: 'Cinzel, serif' }}>2</span>
              </div>
              <div className="text-xs font-bold" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                {sortedStudents[1]?.username}
              </div>
              <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>
                {sortedStudents[1]?.challengeScore.toLocaleString()}
              </div>
            </div>
            {/* 1st */}
            <div className="text-center">
              <div
                className="w-24 h-32 flex items-end justify-center pb-3 mb-2"
                style={{ backgroundColor: '#F4B400', border: '3px solid #D89A00', boxShadow: '0 0 30px rgba(244,180,0,0.4)' }}
              >
                <span className="text-4xl font-black" style={{ color: '#3D000D', fontFamily: 'Cinzel, serif' }}>1</span>
              </div>
              <div className="text-sm font-black" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                {sortedStudents[0]?.username}
              </div>
              <div className="text-xs" style={{ color: '#D89A00' }}>
                {sortedStudents[0]?.challengeScore.toLocaleString()}
              </div>
            </div>
            {/* 3rd */}
            <div className="text-center">
              <div
                className="w-20 h-20 flex items-end justify-center pb-3 mb-2"
                style={{ backgroundColor: '#7A0019', border: '2px solid rgba(205,127,50,0.5)' }}
              >
                <span className="text-3xl font-black" style={{ color: '#CD7F32', fontFamily: 'Cinzel, serif' }}>3</span>
              </div>
              <div className="text-xs font-bold" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                {sortedStudents[2]?.username}
              </div>
              <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>
                {sortedStudents[2]?.challengeScore.toLocaleString()}
              </div>
            </div>
          </div>
        )}

        {/* Ranking list */}
        {tab === 'students' && (
          <TerminalPanel title="STUDENT_RANKINGS" subtitle="top 20 by challenge score" noPadding>
            <table className="w-full text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
              <thead>
                <tr style={{ backgroundColor: '#5C0013', borderBottom: '2px solid rgba(244,180,0,0.4)' }}>
                  {['RANK', 'STUDENT', 'USERNAME', 'TYPE', 'SCORE', 'FOLLOWERS', 'TEAM'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold tracking-widest" style={{ color: '#F4B400' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedStudents.map((s, i) => {
                  const m = medal(i + 1);
                  return (
                    <tr
                      key={s.id}
                      style={{
                        borderBottom: '1px solid rgba(244,180,0,0.15)',
                        backgroundColor: i === 0 ? 'rgba(244,180,0,0.1)' : 'transparent',
                      }}
                    >
                      <td className="px-4 py-3 font-black" style={{ color: m.color }}>{m.icon}</td>
                      <td className="px-4 py-3" style={{ color: '#F7F2E8' }}>{s.name}</td>
                      <td className="px-4 py-3 font-bold" style={{ color: '#F4B400' }}>{s.username}</td>
                      <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.7)' }}>{s.creatorType}</td>
                      <td className="px-4 py-3 font-bold" style={{ color: '#F4B400' }}>{s.challengeScore.toLocaleString()}</td>
                      <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.7)' }}>
                        {s.followers >= 1000000 ? `${(s.followers / 1000000).toFixed(1)}M` : `${(s.followers / 1000).toFixed(0)}K`}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.7)' }}>{s.team}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </TerminalPanel>
        )}

        {tab === 'dorms' && (
          <div className="space-y-4">
            {sortedDorms.map((d, i) => {
              const m = medal(i + 1);
              return (
                <div
                  key={d.id}
                  className="p-5"
                  style={{
                    backgroundColor: '#7A0019',
                    border: `2px solid ${i === 0 ? '#F4B400' : 'rgba(244,180,0,0.3)'}`,
                    boxShadow: i === 0 ? '0 0 20px rgba(244,180,0,0.2)' : 'none',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl font-black w-12 text-center" style={{ color: m.color, fontFamily: 'Cinzel, serif' }}>
                      {m.icon}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                          DORM {d.id}: {d.name}
                        </h3>
                        <span className="text-xs px-2 py-0.5 font-bold" style={{ backgroundColor: d.teamColor + '30', color: d.teamColor, border: `1px solid ${d.teamColor}60`, fontFamily: 'IBM Plex Mono, monospace' }}>
                          {d.team}
                        </span>
                      </div>
                      <div className="w-full h-3 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                        <div
                          className="h-full rounded transition-all"
                          style={{
                            width: `${(d.rankingScore / 10000) * 100}%`,
                            background: i === 0 ? 'linear-gradient(90deg, #F4B400, #FFD700)' : '#D89A00',
                          }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                        {d.rankingScore.toLocaleString()}
                      </div>
                      <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>points</div>
                    </div>
                  </div>
                  <div className="flex gap-6 mt-3 text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    <span>Activity: {d.activityScore}/100</span>
                    <span>Wins: {d.wins}</span>
                    <span>Participation: {d.challengeParticipation}%</span>
                    <span>Leader: {d.dormLeader}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'professors' && (
          <TerminalPanel title="PROFESSOR_RANKINGS" subtitle="by sessions completed" noPadding>
            <table className="w-full text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
              <thead>
                <tr style={{ backgroundColor: '#5C0013', borderBottom: '2px solid rgba(244,180,0,0.4)' }}>
                  {['RANK', 'PROFESSOR', 'DEPARTMENT', 'RATING', 'SESSIONS', 'STUDENTS'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left tracking-widest" style={{ color: '#F4B400' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedProfs.map((p, i) => {
                  const m = medal(i + 1);
                  return (
                    <tr key={p.id} style={{ borderBottom: '1px solid rgba(244,180,0,0.15)' }}>
                      <td className="px-4 py-3 font-black" style={{ color: m.color }}>{m.icon}</td>
                      <td className="px-4 py-3 font-bold" style={{ color: '#F7F2E8' }}>{p.name}</td>
                      <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.6)' }}>{p.department}</td>
                      <td className="px-4 py-3">
                        <span style={{ color: '#F4B400' }}>{'★'.repeat(Math.round(p.rating))}</span>
                        <span style={{ color: 'rgba(244,180,0,0.3)' }}>{'★'.repeat(5 - Math.round(p.rating))}</span>
                        <span className="ml-1" style={{ color: 'rgba(247,242,232,0.5)' }}>{p.rating}</span>
                      </td>
                      <td className="px-4 py-3 font-bold" style={{ color: '#F4B400' }}>{p.sessionsCompleted}</td>
                      <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.6)' }}>{p.assignedStudents}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </TerminalPanel>
        )}

        {tab === 'creators' && (
          <div className="grid grid-cols-2 gap-4">
            {creatorTypeRankings.sort((a, b) => b.avgScore - a.avgScore).map((ct, i) => {
              const m = medal(i + 1);
              return (
                <div
                  key={ct.type}
                  className="p-5"
                  style={{ backgroundColor: '#7A0019', border: `2px solid ${i < 3 ? '#F4B400' : 'rgba(244,180,0,0.3)'}` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black" style={{ color: m.color, fontFamily: 'Cinzel, serif' }}>{m.icon}</span>
                      <h3 className="text-lg font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{ct.type.toUpperCase()}</h3>
                    </div>
                    <div className="text-xl font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                      {ct.avgScore.toLocaleString()}
                    </div>
                  </div>
                  <div className="w-full h-2 rounded mb-3" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                    <div
                      className="h-full rounded"
                      style={{ width: `${(ct.avgScore / 8000) * 100}%`, backgroundColor: '#F4B400' }}
                    />
                  </div>
                  <div className="flex justify-between text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    <span>{ct.count} students</span>
                    <span>Top: {ct.topStudent}</span>
                    <span>Avg: {ct.avgScore.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}

'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import StatCard from '@/components/StatCard';
import Crest from '@/components/Crest';
import { Users, GraduationCap, Building2, Trophy, Calendar, TrendingUp, Zap, Radio } from 'lucide-react';

const activityFeed = [
  { time: '14:32', event: 'Dorm 4 submitted Funniest Moment challenge.', type: 'challenge' },
  { time: '14:28', event: 'Agent00 started Content Architecture lecture.', type: 'academic' },
  { time: '14:21', event: 'New viral clip detected — FunnyJay, 2.3M views.', type: 'viral' },
  { time: '14:15', event: 'Team Red gained 400 points. Now ranked #1.', type: 'points' },
  { time: '14:10', event: 'Professor DDG assigned Brand Project #3.', type: 'academic' },
  { time: '14:05', event: 'Student FunnyJay joined Team Gold rotation.', type: 'roster' },
  { time: '13:58', event: 'Dorm 1 activity score updated: 97/100.', type: 'dorm' },
  { time: '13:45', event: 'WClipz hit 1.2M followers — milestone achieved.', type: 'milestone' },
  { time: '13:30', event: 'Challenge CH-003 voting opens in 30 minutes.', type: 'challenge' },
  { time: '13:12', event: 'Valkyrae logged into Professor Portal.', type: 'system' },
];

const typeColors: Record<string, string> = {
  challenge: '#F4B400',
  academic: '#60a5fa',
  viral: '#f87171',
  points: '#4ade80',
  roster: '#a78bfa',
  dorm: '#F4B400',
  milestone: '#f97316',
  system: 'rgba(247,242,232,0.5)',
};

const topStudents = [
  { rank: 1, username: 'FunnyJay', score: 9840, type: 'Comedy' },
  { rank: 2, username: 'IRLKing', score: 9210, type: 'IRL' },
  { rank: 3, username: 'WClipz', score: 8780, type: 'Gaming' },
  { rank: 4, username: 'CampusComedian', score: 8340, type: 'Comedy' },
  { rank: 5, username: 'CoachReacts', score: 8120, type: 'Reaction' },
];

const topDorms = [
  { rank: 1, name: 'Cenat Hall', score: 9840, team: 'Team Red' },
  { rank: 2, name: 'AMP Tower', score: 9210, team: 'Team Gold' },
  { rank: 3, name: 'Viral Block', score: 8780, team: 'Team Black' },
];

const performanceData = [
  { week: 'WK1', students: 88, engagement: 72, viral: 3 },
  { week: 'WK2', students: 95, engagement: 78, viral: 5 },
  { week: 'WK3', students: 102, engagement: 82, viral: 8 },
  { week: 'WK4', students: 108, engagement: 85, viral: 6 },
  { week: 'WK5', students: 112, engagement: 88, viral: 11 },
  { week: 'WK6', students: 115, engagement: 90, viral: 9 },
  { week: 'WK7', students: 118, engagement: 93, viral: 14 },
  { week: 'WK8', students: 120, engagement: 96, viral: 7 },
];

export default function DashboardPage() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 3000);
    return () => clearInterval(t);
  }, []);

  const currentActivity = activityFeed[tick % activityFeed.length];

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Crest size={40} />
              <div>
                <h1 className="text-2xl font-black tracking-widest" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
                  COMMAND CENTER
                </h1>
                <div className="flex items-center gap-2 text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  SYSTEM_ONLINE &nbsp;|&nbsp; CLASS OF 2026 &nbsp;|&nbsp; WEEK 8
                </div>
              </div>
            </div>
          </div>
          <div
            className="px-4 py-2 text-xs tracking-widest"
            style={{
              backgroundColor: '#7A0019',
              border: '2px solid #F4B400',
              color: '#F4B400',
              fontFamily: 'IBM Plex Mono, monospace',
            }}
          >
            [ LIVE_DASHBOARD // ONLINE ]
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-5 gap-4">
          <StatCard label="TOTAL_STUDENTS" value="120" icon={<Users size={16} />} change="+3 this week" changePositive />
          <StatCard label="PROFESSORS" value="25" icon={<GraduationCap size={16} />} change="18 online now" changePositive />
          <StatCard label="ACTIVE_DORMS" value="12" icon={<Building2 size={16} />} change="All operational" changePositive />
          <StatCard label="CHALLENGES" value="8" icon={<Trophy size={16} />} change="5 active now" changePositive />
          <StatCard label="EVENTS" value="32" icon={<Calendar size={16} />} change="2 live today" changePositive />
        </div>

        {/* Second row */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="ACTIVE_STREAMS" value="22" icon={<Radio size={16} />} change="+5 from yesterday" changePositive color="#5C0013" />
          <StatCard label="VIRAL_CLIPS" value="7" icon={<Zap size={16} />} change="Detected today" changePositive color="#5C0013" />
          <StatCard label="CAMPUS_POINTS" value="94K" icon={<TrendingUp size={16} />} change="+12K this week" changePositive color="#5C0013" />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Activity Feed */}
          <div className="col-span-2">
            <TerminalPanel title="LIVE_ACTIVITY_FEED" subtitle="real-time">
              <div className="space-y-2">
                {activityFeed.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 py-2 border-b"
                    style={{
                      borderColor: 'rgba(244,180,0,0.2)',
                      opacity: i === 0 ? 1 : Math.max(0.3, 1 - i * 0.08),
                    }}
                  >
                    <span className="text-xs shrink-0" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                      {item.time}
                    </span>
                    <div
                      className="w-2 h-2 rounded-full mt-1 shrink-0"
                      style={{ backgroundColor: typeColors[item.type] || '#F4B400' }}
                    />
                    <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                      {item.event}
                    </span>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Top Students */}
            <TerminalPanel title="TOP_STUDENTS" subtitle="by score">
              <div className="space-y-2">
                {topStudents.map((s) => (
                  <div key={s.rank} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-bold w-5"
                        style={{ color: s.rank === 1 ? '#F4B400' : 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}
                      >
                        #{s.rank}
                      </span>
                      <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                        {s.username}
                      </span>
                    </div>
                    <span className="text-xs font-bold" style={{ color: '#F4B400' }}>
                      {s.score.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </TerminalPanel>

            {/* Top Dorms */}
            <TerminalPanel title="DORM_RANKINGS" subtitle="live">
              <div className="space-y-2">
                {topDorms.map((d) => (
                  <div key={d.rank} className="py-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                        #{d.rank} {d.name}
                      </span>
                      <span className="text-xs font-bold" style={{ color: '#F4B400' }}>
                        {d.score.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                      <div
                        className="h-full rounded"
                        style={{
                          width: `${(d.score / 10000) * 100}%`,
                          backgroundColor: '#F4B400',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TerminalPanel>

            {/* Quick Alert */}
            <div
              className="p-4"
              style={{ backgroundColor: '#3D000D', border: '2px solid rgba(244,180,0,0.5)' }}
            >
              <div className="text-xs font-bold mb-2" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                [ LIVE_UPDATE ]
              </div>
              <div className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                {currentActivity.event}
              </div>
              <div className="text-xs mt-1" style={{ color: 'rgba(247,242,232,0.5)' }}>
                {currentActivity.time}
              </div>
            </div>
          </div>
        </div>

        {/* Performance chart (CSS-based bar chart) */}
        <TerminalPanel title="WEEKLY_PERFORMANCE" subtitle="8-week overview">
          <div className="flex items-end gap-4 h-32">
            {performanceData.map((d) => (
              <div key={d.week} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-0.5 items-end" style={{ height: '100px' }}>
                  <div
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${(d.students / 120) * 100}px`,
                      backgroundColor: '#F4B400',
                      opacity: 0.9,
                    }}
                    title={`Students: ${d.students}`}
                  />
                  <div
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${d.engagement}px`,
                      backgroundColor: '#D89A00',
                      opacity: 0.7,
                    }}
                    title={`Engagement: ${d.engagement}%`}
                  />
                  <div
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${d.viral * 6}px`,
                      backgroundColor: '#f87171',
                      opacity: 0.9,
                    }}
                    title={`Viral clips: ${d.viral}`}
                  />
                </div>
                <span className="text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {d.week}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-6 mt-3">
            {[
              { color: '#F4B400', label: 'Students Active' },
              { color: '#D89A00', label: 'Engagement %' },
              { color: '#f87171', label: 'Viral Clips' },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }} />
                <span className="text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>
    </AppShell>
  );
}

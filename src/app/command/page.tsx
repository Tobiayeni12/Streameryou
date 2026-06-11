'use client';

import { useState, useEffect, useRef } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { Radio, Zap, Users, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';

const feedEvents = [
  { type: 'challenge', text: 'Dorm 4 submitted Funniest Moment challenge.', time: 0 },
  { type: 'academic', text: 'Agent00 started Content Architecture lecture.', time: 3000 },
  { type: 'viral', text: '⚡ New viral clip detected — FunnyJay, 2.3M views and climbing.', time: 6000 },
  { type: 'points', text: 'Team Red gained 400 points. Now ranked #1 campus-wide.', time: 9000 },
  { type: 'academic', text: 'Professor DDG assigned Brand Development Project #3.', time: 12000 },
  { type: 'roster', text: 'Student FunnyJay invited to feature on Kai\'s stream tonight.', time: 15000 },
  { type: 'dorm', text: 'Dorm 1 activity score updated: 97/100. New campus record.', time: 18000 },
  { type: 'milestone', text: '🎯 WClipz just hit 1.5M followers — milestone unlocked!', time: 21000 },
  { type: 'system', text: 'System: Challenge CH-003 voting closes in 2 hours.', time: 24000 },
  { type: 'academic', text: 'Valkyrae started Creator Leadership seminar — 30 students attending.', time: 27000 },
  { type: 'viral', text: '⚡ Viral clip detected — CampusComedian trending on X (Twitter).', time: 30000 },
  { type: 'challenge', text: 'Dorm 6 submitted Best Collaboration entry. Votes incoming.', time: 33000 },
  { type: 'points', text: 'Team Gold gains 250 points from challenge submission.', time: 36000 },
  { type: 'roster', text: 'Student IRLKing started 24-hour campus IRL stream.', time: 39000 },
  { type: 'milestone', text: '🏆 Cenat Hall wins Week 8 Dorm Challenge Battle!', time: 42000 },
];

const typeColors: Record<string, { text: string; dot: string; label: string }> = {
  challenge: { text: '#F4B400', dot: '#F4B400', label: 'CHALLENGE' },
  academic: { text: '#60a5fa', dot: '#60a5fa', label: 'ACADEMIC' },
  viral: { text: '#f87171', dot: '#f87171', label: 'VIRAL' },
  points: { text: '#4ade80', dot: '#4ade80', label: 'POINTS' },
  roster: { text: '#a78bfa', dot: '#a78bfa', label: 'ROSTER' },
  dorm: { text: '#fb923c', dot: '#fb923c', label: 'DORM' },
  milestone: { text: '#fbbf24', dot: '#fbbf24', label: 'MILESTONE' },
  system: { text: 'rgba(247,242,232,0.5)', dot: 'rgba(247,242,232,0.4)', label: 'SYSTEM' },
};

function LiveStat({ label, value, sub, icon, pulse }: { label: string; value: string; sub: string; icon: React.ReactNode; pulse?: boolean }) {
  return (
    <div className="p-5" style={{ backgroundColor: '#7A0019', border: '2px solid #F4B400' }}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {pulse && <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
          <span className="text-xs tracking-widest" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
            {label}
          </span>
        </div>
        <span style={{ color: '#F4B400' }}>{icon}</span>
      </div>
      <div className="text-4xl font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{value}</div>
      <div className="text-xs mt-1" style={{ color: '#4ade80', fontFamily: 'IBM Plex Mono, monospace' }}>{sub}</div>
    </div>
  );
}

export default function CommandPage() {
  const [feedItems, setFeedItems] = useState<typeof feedEvents>([]);
  const [seconds, setSeconds] = useState(0);
  const [streams, setStreams] = useState(22);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const newItems = feedEvents.filter((e) => e.time <= elapsed);
      setFeedItems(newItems.reverse());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setSeconds((s) => s + 1);
      if (Math.random() < 0.1) setStreams((s) => Math.max(18, Math.min(28, s + (Math.random() > 0.5 ? 1 : -1))));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = new Date(Date.now() + seconds * 1000).toLocaleTimeString();

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div
          className="p-4 flex items-center justify-between"
          style={{ backgroundColor: '#3D000D', border: '3px solid #F4B400' }}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              <span className="text-lg font-black tracking-widest" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                [ LIVE_COMMAND_CENTER ]
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace', color: 'rgba(247,242,232,0.6)' }}>
            <span>WEEK_08 &nbsp;|&nbsp; DAY_47</span>
            <span style={{ color: '#F4B400' }}>SYSTEM_TIME: {timeStr}</span>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#F4B400' }} />
            </div>
          </div>
        </div>

        {/* Live stats */}
        <div className="grid grid-cols-5 gap-4">
          <LiveStat label="STUDENTS_CHECKED_IN" value="118/120" sub="▲ 2 arriving" icon={<Users size={18} />} pulse />
          <LiveStat label="ACTIVE_STREAMS" value={streams.toString()} sub="↑ live now" icon={<Radio size={18} />} pulse />
          <LiveStat label="CURRENT_EVENTS" value="3" sub="In progress" icon={<Calendar size={18} />} />
          <LiveStat label="VIRAL_CLIPS" value="7" sub="Trending today" icon={<Zap size={18} />} pulse />
          <LiveStat label="PROFESSORS_ONLINE" value="18/25" sub="Active sessions" icon={<TrendingUp size={18} />} />
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Live Feed */}
          <div className="col-span-2">
            <TerminalPanel title="LIVE_ACTIVITY_FEED" subtitle="real-time campus events">
              <div
                ref={feedRef}
                className="space-y-2 max-h-96 overflow-y-auto"
              >
                {feedItems.length === 0 && (
                  <div className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    Initializing feed...
                  </div>
                )}
                {feedItems.map((item, i) => {
                  const colors = typeColors[item.type];
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-3 py-2.5 border-b"
                      style={{ borderColor: 'rgba(244,180,0,0.15)', animation: 'fadeIn 0.3s ease' }}
                    >
                      <div className="w-2 h-2 rounded-full mt-1 shrink-0" style={{ backgroundColor: colors.dot }} />
                      <span
                        className="text-xs px-1.5 py-0.5 shrink-0"
                        style={{
                          backgroundColor: `${colors.dot}20`,
                          color: colors.dot,
                          border: `1px solid ${colors.dot}40`,
                          fontFamily: 'IBM Plex Mono, monospace',
                          fontSize: '10px',
                        }}
                      >
                        {colors.label}
                      </span>
                      <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </TerminalPanel>
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {/* Active events */}
            <TerminalPanel title="ACTIVE_EVENTS" subtitle="live now">
              <div className="space-y-3">
                {[
                  { name: 'Agent00 Content Lecture', type: 'LECTURE', progress: 65 },
                  { name: 'IRLKing 24hr Stream', type: 'STREAM', progress: 42 },
                  { name: 'Druski Character Workshop', type: 'WORKSHOP', progress: 78 },
                ].map((ev) => (
                  <div key={ev.name} className="p-3" style={{ backgroundColor: '#5C0013', border: '1px solid rgba(244,180,0,0.3)' }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>{ev.name}</span>
                      <span className="text-xs" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>{ev.type}</span>
                    </div>
                    <div className="h-1.5 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                      <div className="h-full rounded animate-pulse" style={{ width: `${ev.progress}%`, backgroundColor: '#F4B400' }} />
                    </div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
                      {ev.progress}% complete
                    </div>
                  </div>
                ))}
              </div>
            </TerminalPanel>

            {/* Alerts */}
            <TerminalPanel title="SYSTEM_ALERTS" subtitle="priority">
              <div className="space-y-2">
                {[
                  { msg: 'CH-003 voting closes in 2hrs', level: 'HIGH' },
                  { msg: 'Studio A reopens at 4PM', level: 'MED' },
                  { msg: 'Dean keynote tonight 6PM', level: 'HIGH' },
                ].map((alert) => (
                  <div
                    key={alert.msg}
                    className="flex items-center gap-2 p-2"
                    style={{
                      backgroundColor: alert.level === 'HIGH' ? 'rgba(248,113,113,0.1)' : 'rgba(244,180,0,0.1)',
                      border: `1px solid ${alert.level === 'HIGH' ? 'rgba(248,113,113,0.4)' : 'rgba(244,180,0,0.3)'}`,
                    }}
                  >
                    <AlertTriangle size={12} style={{ color: alert.level === 'HIGH' ? '#f87171' : '#F4B400' }} />
                    <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>{alert.msg}</span>
                    <span
                      className="ml-auto text-xs"
                      style={{ color: alert.level === 'HIGH' ? '#f87171' : '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
                    >
                      {alert.level}
                    </span>
                  </div>
                ))}
              </div>
            </TerminalPanel>

            {/* Stream meter */}
            <TerminalPanel title="STREAM_LOAD" subtitle="campus bandwidth">
              <div className="space-y-2">
                {[
                  { label: 'Twitch', load: 78, streams: 12 },
                  { label: 'YouTube', load: 54, streams: 7 },
                  { label: 'TikTok Live', load: 32, streams: 3 },
                ].map((platform) => (
                  <div key={platform.label}>
                    <div className="flex justify-between text-xs mb-1" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                      <span style={{ color: 'rgba(247,242,232,0.7)' }}>{platform.label}</span>
                      <span style={{ color: '#F4B400' }}>{platform.streams} live</span>
                    </div>
                    <div className="h-2 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                      <div
                        className="h-full rounded"
                        style={{
                          width: `${platform.load}%`,
                          backgroundColor: platform.load > 70 ? '#f87171' : '#F4B400',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          </div>
        </div>

        {/* Bottom row: campus map-like overview */}
        <TerminalPanel title="CAMPUS_OVERVIEW" subtitle="dorm status">
          <div className="grid grid-cols-12 gap-2">
            {Array.from({ length: 12 }, (_, i) => {
              const dormNum = i + 1;
              const isActive = [1, 2, 3, 5, 6].includes(dormNum);
              const hasStream = [1, 3, 6, 9].includes(dormNum);
              return (
                <div
                  key={dormNum}
                  className="p-3 text-center"
                  style={{
                    backgroundColor: isActive ? 'rgba(244,180,0,0.1)' : '#5C0013',
                    border: `2px solid ${isActive ? '#F4B400' : 'rgba(244,180,0,0.2)'}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{dormNum}</span>
                    {hasStream && <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                  </div>
                  <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    {isActive ? 'ACTIVE' : 'IDLE'}
                  </div>
                </div>
              );
            })}
          </div>
        </TerminalPanel>
      </div>
    </AppShell>
  );
}

'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { TrendingUp, Users, Zap, Trophy } from 'lucide-react';

const weeklyData = [
  { week: 'WK1', students: 88, streams: 12, viral: 3, points: 8400 },
  { week: 'WK2', students: 95, streams: 15, viral: 5, points: 11200 },
  { week: 'WK3', students: 102, streams: 18, viral: 8, points: 14800 },
  { week: 'WK4', students: 108, streams: 20, viral: 6, points: 17300 },
  { week: 'WK5', students: 112, streams: 21, viral: 11, points: 21100 },
  { week: 'WK6', students: 115, streams: 23, viral: 9, points: 24700 },
  { week: 'WK7', students: 118, streams: 24, viral: 14, points: 29800 },
  { week: 'WK8', students: 120, streams: 22, viral: 7, points: 34200 },
];

const creatorData = [
  { type: 'Gaming', count: 18, color: '#60a5fa' },
  { type: 'Lifestyle', count: 16, color: '#e879f9' },
  { type: 'Comedy', count: 15, color: '#fb923c' },
  { type: 'IRL', count: 14, color: '#4ade80' },
  { type: 'Reaction', count: 13, color: '#f87171' },
  { type: 'Music', count: 12, color: '#fbbf24' },
  { type: 'Education', count: 11, color: '#38bdf8' },
  { type: 'Sports', count: 10, color: '#a3e635' },
];

const dormPerformance = [
  { name: 'Cenat Hall', score: 9840, change: +12 },
  { name: 'AMP Tower', score: 9210, change: +8 },
  { name: 'Viral Block', score: 8780, change: +15 },
  { name: 'Speed House', score: 8340, change: +5 },
  { name: 'React Central', score: 8120, change: +18 },
  { name: 'Comedy Corner', score: 7890, change: -3 },
];

const engagementMetrics = [
  { label: 'Avg Stream Duration', value: '2.4 hrs', change: '+12%', pos: true },
  { label: 'Avg Concurrent Viewers', value: '1,840', change: '+24%', pos: true },
  { label: 'Challenge Participation', value: '73%', change: '+9%', pos: true },
  { label: 'Content Upload Rate', value: '4.2/wk', change: '+18%', pos: true },
  { label: 'Follower Growth Rate', value: '+8.3%', change: '+2.1%', pos: true },
  { label: 'Collaboration Rate', value: '31%', change: '+6%', pos: true },
];

type Tab = 'growth' | 'dorms' | 'creators' | 'engagement';

function BarChart({ data, maxValue, colorKey, valueKey }: { data: { week: string; [key: string]: number | string }[]; maxValue: number; colorKey: string; valueKey: string }) {
  return (
    <div className="flex items-end gap-3 h-40">
      {data.map((d) => {
        const val = d[valueKey] as number;
        return (
          <div key={d.week} className="flex-1 flex flex-col items-center gap-1">
            <div className="text-xs" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px' }}>
              {val}
            </div>
            <div
              className="w-full rounded-t-sm transition-all"
              style={{
                height: `${(val / maxValue) * 120}px`,
                background: `linear-gradient(to top, ${colorKey}, ${colorKey}99)`,
              }}
            />
            <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px' }}>
              {d.week}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function AnalyticsPage() {
  const [tab, setTab] = useState<Tab>('growth');

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'growth', label: 'STUDENT GROWTH', icon: <TrendingUp size={12} /> },
    { key: 'dorms', label: 'DORM PERFORMANCE', icon: <Trophy size={12} /> },
    { key: 'creators', label: 'CREATOR TYPES', icon: <Users size={12} /> },
    { key: 'engagement', label: 'ENGAGEMENT', icon: <Zap size={12} /> },
  ];

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            ANALYTICS CENTER
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; CAMPUS-WIDE PERFORMANCE DATA &nbsp;|&nbsp; 8-WEEK OVERVIEW &nbsp;|&nbsp; CLASS OF 2026
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'TOTAL CAMPUS POINTS', value: '94,200', sub: '+12K week 8', icon: <Trophy size={16} /> },
            { label: 'TOTAL STREAMS', value: '1,847', sub: '+156 this week', icon: <Zap size={16} /> },
            { label: 'VIRAL MOMENTS', value: '63', sub: '8-week total', icon: <TrendingUp size={16} /> },
            { label: 'CHALLENGES COMPLETED', value: '3', sub: '5 in progress', icon: <Users size={16} /> },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="p-5"
              style={{ backgroundColor: '#7A0019', border: '2px solid #F4B400' }}
            >
              <div className="flex justify-between mb-2">
                <span className="text-xs tracking-widest" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>{kpi.label}</span>
                <span style={{ color: '#F4B400' }}>{kpi.icon}</span>
              </div>
              <div className="text-3xl font-black mb-1" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{kpi.value}</div>
              <div className="text-xs" style={{ color: '#4ade80', fontFamily: 'IBM Plex Mono, monospace' }}>▲ {kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="px-4 py-2 text-xs font-bold tracking-wider transition-all flex items-center gap-2"
              style={{
                backgroundColor: tab === t.key ? '#F4B400' : '#7A0019',
                color: tab === t.key ? '#3D000D' : 'rgba(247,242,232,0.7)',
                border: `2px solid ${tab === t.key ? '#D89A00' : 'rgba(244,180,0,0.3)'}`,
                fontFamily: 'IBM Plex Mono, monospace',
              }}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'growth' && (
          <div className="grid grid-cols-2 gap-6">
            <TerminalPanel title="STUDENT_ENROLLMENT" subtitle="weekly growth">
              <BarChart data={weeklyData} maxValue={120} colorKey="#F4B400" valueKey="students" />
            </TerminalPanel>
            <TerminalPanel title="ACTIVE_STREAMS" subtitle="weekly">
              <BarChart data={weeklyData} maxValue={28} colorKey="#60a5fa" valueKey="streams" />
            </TerminalPanel>
            <TerminalPanel title="VIRAL_CLIPS" subtitle="detected weekly">
              <BarChart data={weeklyData} maxValue={15} colorKey="#f87171" valueKey="viral" />
            </TerminalPanel>
            <TerminalPanel title="CAMPUS_POINTS_EARNED" subtitle="weekly accumulation">
              <BarChart data={weeklyData} maxValue={40000} colorKey="#4ade80" valueKey="points" />
            </TerminalPanel>
          </div>
        )}

        {tab === 'dorms' && (
          <div className="space-y-3">
            {dormPerformance.map((d, i) => (
              <div
                key={d.name}
                className="p-5 flex items-center gap-6"
                style={{ backgroundColor: '#7A0019', border: `2px solid ${i === 0 ? '#F4B400' : 'rgba(244,180,0,0.3)'}` }}
              >
                <div className="text-2xl font-black w-8 text-center" style={{ color: i === 0 ? '#F4B400' : 'rgba(247,242,232,0.4)', fontFamily: 'Cinzel, serif' }}>
                  #{i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <span className="font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>{d.name}</span>
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs"
                        style={{ color: d.change > 0 ? '#4ade80' : '#f87171', fontFamily: 'IBM Plex Mono, monospace' }}
                      >
                        {d.change > 0 ? '▲' : '▼'} {Math.abs(d.change)}% WoW
                      </span>
                      <span className="text-lg font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                        {d.score.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="h-3 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                    <div
                      className="h-full rounded"
                      style={{
                        width: `${(d.score / 10000) * 100}%`,
                        background: i === 0 ? 'linear-gradient(90deg, #F4B400, #FFD700)' : '#D89A00',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'creators' && (
          <div className="grid grid-cols-2 gap-6">
            {/* Donut-style visualization (CSS-based) */}
            <TerminalPanel title="CREATOR_DISTRIBUTION" subtitle="by type">
              <div className="space-y-3">
                {creatorData.map((c) => (
                  <div key={c.type}>
                    <div className="flex justify-between text-xs mb-1" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                      <span style={{ color: c.color }}>{c.type}</span>
                      <span style={{ color: 'rgba(247,242,232,0.6)' }}>{c.count} students ({Math.round(c.count / 120 * 100)}%)</span>
                    </div>
                    <div className="h-4 rounded" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                      <div
                        className="h-full rounded"
                        style={{ width: `${(c.count / 18) * 100}%`, backgroundColor: c.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TerminalPanel>

            <TerminalPanel title="CREATOR_METRICS" subtitle="by category">
              <div className="grid grid-cols-2 gap-3">
                {creatorData.map((c) => (
                  <div
                    key={c.type}
                    className="p-3 text-center"
                    style={{ backgroundColor: `${c.color}15`, border: `2px solid ${c.color}40` }}
                  >
                    <div className="text-2xl font-black" style={{ color: c.color, fontFamily: 'Cinzel, serif' }}>{c.count}</div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>{c.type}</div>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          </div>
        )}

        {tab === 'engagement' && (
          <div className="grid grid-cols-3 gap-4">
            {engagementMetrics.map((m) => (
              <div
                key={m.label}
                className="p-5"
                style={{ backgroundColor: '#7A0019', border: '2px solid rgba(244,180,0,0.4)' }}
              >
                <div className="text-xs mb-3 tracking-widest" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {m.label.toUpperCase()}
                </div>
                <div className="text-3xl font-black mb-1" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                  {m.value}
                </div>
                <div className="text-xs" style={{ color: m.pos ? '#4ade80' : '#f87171', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {m.pos ? '▲' : '▼'} {m.change} vs last week
                </div>
              </div>
            ))}

            {/* Trend over weeks */}
            <div className="col-span-3">
              <TerminalPanel title="ENGAGEMENT_TREND" subtitle="8-week view">
                <div className="flex items-end gap-4 h-32">
                  {weeklyData.map((d, i) => {
                    const engagement = 72 + i * 3.4;
                    return (
                      <div key={d.week} className="flex-1 flex flex-col items-center">
                        <div className="text-xs mb-1" style={{ color: '#4ade80', fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px' }}>
                          {Math.round(engagement)}%
                        </div>
                        <div
                          className="w-full rounded-t-sm"
                          style={{ height: `${engagement * 1.1}px`, background: 'linear-gradient(to top, #4ade80, #4ade8066)' }}
                        />
                        <div className="text-xs mt-1" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px' }}>
                          {d.week}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TerminalPanel>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { professors } from '@/data/professors';
import { Users, Star, BookOpen, Clock, Radio } from 'lucide-react';

function formatFollowers(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

export default function ProfessorsPage() {
  const [selected, setSelected] = useState(professors[0]);
  const [search, setSearch] = useState('');

  const filtered = professors.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.department.toLowerCase().includes(search.toLowerCase()) ||
    p.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            PROFESSOR PORTAL
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; {professors.filter((p) => p.isOnline).length} PROFESSORS ONLINE &nbsp;|&nbsp; {professors.length} TOTAL FACULTY
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* List */}
          <div className="space-y-3">
            <div className="relative">
              <input
                type="text"
                placeholder="SEARCH FACULTY..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 text-xs outline-none"
                style={{
                  backgroundColor: '#7A0019',
                  border: '2px solid #F4B400',
                  color: '#F7F2E8',
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
              />
            </div>
            <div className="space-y-2 max-h-[calc(100vh-260px)] overflow-y-auto">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className="w-full text-left p-3 transition-all"
                  style={{
                    backgroundColor: selected.id === p.id ? '#F4B400' : '#7A0019',
                    border: `2px solid ${selected.id === p.id ? '#D89A00' : 'rgba(244,180,0,0.3)'}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-xs font-bold"
                      style={{ color: selected.id === p.id ? '#3D000D' : '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
                    >
                      {p.name}
                    </span>
                    <div className="flex items-center gap-1">
                      {p.isOnline && <div className="w-2 h-2 rounded-full bg-green-400" />}
                      {p.id === 'PROF-001' && (
                        <span className="text-xs px-1" style={{ backgroundColor: selected.id === p.id ? '#3D000D' : '#F4B400', color: selected.id === p.id ? '#F4B400' : '#3D000D' }}>
                          DEAN
                        </span>
                      )}
                    </div>
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: selected.id === p.id ? 'rgba(61,0,13,0.7)' : 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {p.department}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Detail */}
          <div className="col-span-2 space-y-4">
            {/* Profile card */}
            <div
              className="p-6"
              style={{ backgroundColor: '#7A0019', border: '3px solid #F4B400' }}
            >
              <div className="flex items-start gap-6">
                <div
                  className="w-20 h-20 flex items-center justify-center text-2xl font-black shrink-0"
                  style={{ backgroundColor: '#5C0013', border: '3px solid #F4B400', color: '#F4B400', fontFamily: 'Cinzel, serif' }}
                >
                  {selected.username.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-black mb-1" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                        {selected.name}
                      </h2>
                      <div className="text-sm mb-1" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                        {selected.title}
                      </div>
                      <div className="text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                        {selected.department} &nbsp;·&nbsp; {selected.specialty}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {selected.isOnline && (
                        <div className="flex items-center gap-1 px-2 py-1" style={{ backgroundColor: 'rgba(74,222,128,0.1)', border: '1px solid #4ade80' }}>
                          <Radio size={10} style={{ color: '#4ade80' }} />
                          <span className="text-xs" style={{ color: '#4ade80', fontFamily: 'IBM Plex Mono, monospace' }}>ONLINE</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    {selected.bio}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'FOLLOWERS', value: formatFollowers(selected.followers), icon: <Users size={14} /> },
                { label: 'RATING', value: `${selected.rating}/5.0`, icon: <Star size={14} /> },
                { label: 'STUDENTS', value: selected.assignedStudents, icon: <Users size={14} /> },
                { label: 'SESSIONS', value: selected.sessionsCompleted, icon: <BookOpen size={14} /> },
              ].map((stat) => (
                <div key={stat.label} className="p-3" style={{ backgroundColor: '#7A0019', border: '2px solid rgba(244,180,0,0.4)' }}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>{stat.label}</span>
                    <span style={{ color: '#F4B400' }}>{stat.icon}</span>
                  </div>
                  <div className="text-lg font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Courses */}
              <TerminalPanel title="COURSES" subtitle="curriculum">
                <div className="space-y-2">
                  {selected.courses.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 py-1.5 border-b" style={{ borderColor: 'rgba(244,180,0,0.2)' }}>
                      <span className="text-xs" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>0{i + 1}.</span>
                      <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>{c}</span>
                    </div>
                  ))}
                </div>
              </TerminalPanel>

              {/* Upcoming Sessions */}
              <TerminalPanel title="UPCOMING_SESSIONS" subtitle="schedule">
                <div className="space-y-3">
                  {selected.upcomingSessions.map((session, i) => (
                    <div key={i} className="p-3" style={{ backgroundColor: '#5C0013', border: '1px solid rgba(244,180,0,0.3)' }}>
                      <div className="text-xs font-bold mb-1" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                        {session.title}
                      </div>
                      <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                        <Clock size={10} />
                        {session.date} @ {session.time}
                      </div>
                    </div>
                  ))}
                  {selected.upcomingSessions.length === 0 && (
                    <div className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
                      No upcoming sessions scheduled.
                    </div>
                  )}
                </div>
              </TerminalPanel>
            </div>

            {/* Office Hours */}
            <div
              className="p-4 flex items-center gap-4"
              style={{ backgroundColor: '#5C0013', border: '2px solid rgba(244,180,0,0.4)' }}
            >
              <Clock size={20} style={{ color: '#F4B400' }} />
              <div>
                <div className="text-xs tracking-widest mb-1" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  OFFICE HOURS
                </div>
                <div className="text-sm font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {selected.officeHours}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

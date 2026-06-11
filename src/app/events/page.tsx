'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { events, Event } from '@/data/events';
import { Calendar, Clock, MapPin, Users, Radio } from 'lucide-react';

const typeColors: Record<string, string> = {
  Lecture: '#60a5fa',
  Challenge: '#F4B400',
  Competition: '#f87171',
  'Guest Speaker': '#fbbf24',
  'Meet & Greet': '#4ade80',
  Social: '#e879f9',
  Ceremony: '#F4B400',
};

const statusColors: Record<string, string> = {
  Upcoming: 'rgba(247,242,232,0.6)',
  Live: '#4ade80',
  Completed: 'rgba(247,242,232,0.3)',
};

export default function EventsPage() {
  const [filter, setFilter] = useState<'All' | 'Upcoming' | 'Live' | 'Completed'>('All');
  const [selected, setSelected] = useState<Event | null>(events[0]);

  const filtered = events.filter((e) => filter === 'All' || e.status === filter);

  const upcoming = events.filter((e) => e.status === 'Upcoming');
  const live = events.filter((e) => e.status === 'Live');
  const featured = events.filter((e) => e.featured && e.status !== 'Completed');

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            EVENTS & SCHEDULE
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; {live.length} LIVE NOW &nbsp;|&nbsp; {upcoming.length} UPCOMING &nbsp;|&nbsp; {events.length} TOTAL
          </div>
        </div>

        {/* Live events banner */}
        {live.length > 0 && (
          <div
            className="p-4 flex items-center gap-4"
            style={{ backgroundColor: 'rgba(74,222,128,0.1)', border: '2px solid rgba(74,222,128,0.5)' }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              <Radio size={16} style={{ color: '#4ade80' }} />
            </div>
            <div className="text-xs" style={{ color: '#4ade80', fontFamily: 'IBM Plex Mono, monospace' }}>
              LIVE NOW: {live.map((e) => e.title).join(' &nbsp;·&nbsp; ')}
            </div>
          </div>
        )}

        {/* Featured Events */}
        <div>
          <div className="text-xs mb-3 tracking-widest" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            FEATURED EVENTS
          </div>
          <div className="grid grid-cols-3 gap-4">
            {featured.slice(0, 3).map((e) => (
              <button
                key={e.id}
                onClick={() => setSelected(e)}
                className="p-5 text-left transition-all"
                style={{
                  backgroundColor: selected?.id === e.id ? 'rgba(244,180,0,0.15)' : '#7A0019',
                  border: `3px solid ${selected?.id === e.id ? '#F4B400' : 'rgba(244,180,0,0.4)'}`,
                }}
              >
                <div
                  className="text-xs px-2 py-0.5 inline-block mb-2"
                  style={{
                    backgroundColor: typeColors[e.type] + '20',
                    color: typeColors[e.type],
                    border: `1px solid ${typeColors[e.type]}40`,
                    fontFamily: 'IBM Plex Mono, monospace',
                  }}
                >
                  {e.type.toUpperCase()}
                </div>
                <div className="font-black text-sm mb-2" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{e.title}</div>
                <div className="text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {e.date} &nbsp;·&nbsp; {e.time}
                </div>
                <div className="text-xs mt-1" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  Host: {e.host}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2">
          {(['All', 'Upcoming', 'Live', 'Completed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-4 py-2 text-xs font-bold tracking-widest transition-all"
              style={{
                backgroundColor: filter === f ? '#F4B400' : '#7A0019',
                color: filter === f ? '#3D000D' : 'rgba(247,242,232,0.7)',
                border: `2px solid ${filter === f ? '#D89A00' : 'rgba(244,180,0,0.3)'}`,
                fontFamily: 'IBM Plex Mono, monospace',
              }}
            >
              {f.toUpperCase()} ({f === 'All' ? events.length : events.filter((e) => e.status === f).length})
            </button>
          ))}
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-3 gap-6">
          {/* Event list */}
          <div className="col-span-1 space-y-2 max-h-[600px] overflow-y-auto">
            {filtered.map((e) => (
              <button
                key={e.id}
                onClick={() => setSelected(e)}
                className="w-full text-left p-4 transition-all"
                style={{
                  backgroundColor: selected?.id === e.id ? '#F4B400' : '#7A0019',
                  border: `2px solid ${selected?.id === e.id ? '#D89A00' : 'rgba(244,180,0,0.3)'}`,
                }}
              >
                <div className="flex items-start justify-between mb-1">
                  <span
                    className="text-xs font-bold"
                    style={{
                      color: selected?.id === e.id ? '#3D000D' : '#F4B400',
                      fontFamily: 'IBM Plex Mono, monospace',
                    }}
                  >
                    {e.title}
                  </span>
                  {e.status === 'Live' && <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />}
                </div>
                <div
                  className="text-xs"
                  style={{
                    color: selected?.id === e.id ? 'rgba(61,0,13,0.7)' : 'rgba(247,242,232,0.5)',
                    fontFamily: 'IBM Plex Mono, monospace',
                  }}
                >
                  {e.date} · {e.time}
                </div>
              </button>
            ))}
          </div>

          {/* Event detail */}
          <div className="col-span-2">
            {selected ? (
              <TerminalPanel title="EVENT_DETAIL" subtitle={selected.id}>
                <div className="space-y-6">
                  <div>
                    <div
                      className="text-xs px-2 py-1 inline-block mb-3"
                      style={{
                        backgroundColor: typeColors[selected.type] + '20',
                        color: typeColors[selected.type],
                        border: `1px solid ${typeColors[selected.type]}40`,
                        fontFamily: 'IBM Plex Mono, monospace',
                      }}
                    >
                      {selected.type.toUpperCase()}
                    </div>
                    <h2
                      className="text-2xl font-black mb-2"
                      style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}
                    >
                      {selected.title}
                    </h2>
                    <div
                      className="text-xs px-2 py-1 inline-block"
                      style={{
                        color: statusColors[selected.status],
                        border: `1px solid ${statusColors[selected.status]}60`,
                        backgroundColor: `${statusColors[selected.status]}10`,
                        fontFamily: 'IBM Plex Mono, monospace',
                      }}
                    >
                      {selected.status.toUpperCase()}
                    </div>
                  </div>

                  <p className="text-sm" style={{ color: 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    {selected.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: <Calendar size={14} />, label: 'DATE', value: selected.date },
                      { icon: <Clock size={14} />, label: 'TIME', value: selected.time },
                      { icon: <MapPin size={14} />, label: 'LOCATION', value: selected.location },
                      { icon: <Users size={14} />, label: 'HOST', value: selected.host },
                    ].map((info) => (
                      <div key={info.label} className="flex items-center gap-3 p-3" style={{ backgroundColor: '#5C0013', border: '1px solid rgba(244,180,0,0.3)' }}>
                        <span style={{ color: '#F4B400' }}>{info.icon}</span>
                        <div>
                          <div className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>{info.label}</div>
                          <div className="text-sm font-bold" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>{info.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Registration bar */}
                  <div>
                    <div className="flex justify-between text-xs mb-2" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                      <span style={{ color: 'rgba(247,242,232,0.6)' }}>REGISTERED</span>
                      <span style={{ color: '#F4B400' }}>{selected.registered} / {selected.capacity}</span>
                    </div>
                    <div className="h-3 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                      <div
                        className="h-full rounded"
                        style={{
                          width: `${(selected.registered / selected.capacity) * 100}%`,
                          background: 'linear-gradient(90deg, #F4B400, #FFD700)',
                        }}
                      />
                    </div>
                    {selected.registered >= selected.capacity && (
                      <div className="text-xs mt-1" style={{ color: '#f87171', fontFamily: 'IBM Plex Mono, monospace' }}>
                        CAPACITY FULL — WAITLIST AVAILABLE
                      </div>
                    )}
                  </div>
                </div>
              </TerminalPanel>
            ) : (
              <div
                className="flex items-center justify-center h-64"
                style={{ border: '2px dashed rgba(244,180,0,0.3)', backgroundColor: '#7A0019' }}
              >
                <span className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  Select an event to view details
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

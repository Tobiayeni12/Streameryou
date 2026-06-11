'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { announcements, Announcement } from '@/data/announcements';
import { Bell, Pin, AlertTriangle, Filter } from 'lucide-react';

const categoryColors: Record<string, string> = {
  Academic: '#60a5fa',
  Challenge: '#F4B400',
  Event: '#4ade80',
  Dorm: '#fb923c',
  Emergency: '#f87171',
  General: 'rgba(247,242,232,0.6)',
};

const priorityColors: Record<string, string> = {
  High: '#f87171',
  Medium: '#F4B400',
  Low: 'rgba(247,242,232,0.5)',
};

function formatTime(ts: string) {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AnnouncementsPage() {
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [selected, setSelected] = useState<Announcement | null>(announcements[0]);

  const pinned = announcements.filter((a) => a.pinned);
  const filtered = announcements.filter((a) => {
    const matchCat = filterCategory === 'All' || a.category === filterCategory;
    const matchPri = filterPriority === 'All' || a.priority === filterPriority;
    return matchCat && matchPri;
  }).sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  const categories = ['All', 'Academic', 'Challenge', 'Event', 'Dorm', 'Emergency', 'General'];

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            ANNOUNCEMENTS
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; {pinned.length} PINNED &nbsp;|&nbsp; {announcements.length} TOTAL &nbsp;|&nbsp; UNIVERSITY-WIDE BROADCAST
          </div>
        </div>

        {/* Emergency banner */}
        {announcements.some((a) => a.category === 'Emergency') && (
          <div
            className="p-4 flex items-center gap-4 animate-pulse"
            style={{ backgroundColor: 'rgba(248,113,113,0.1)', border: '2px solid rgba(248,113,113,0.5)' }}
          >
            <AlertTriangle size={18} style={{ color: '#f87171' }} />
            <div>
              <div className="text-xs font-bold mb-0.5" style={{ color: '#f87171', fontFamily: 'IBM Plex Mono, monospace' }}>
                EMERGENCY NOTICE ACTIVE
              </div>
              <div className="text-xs" style={{ color: 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}>
                {announcements.find((a) => a.category === 'Emergency')?.title}
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <TerminalPanel title="BROADCAST_FILTER" subtitle="category / priority">
          <div className="flex flex-wrap gap-3">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 text-xs outline-none"
              style={{ backgroundColor: '#3D000D', border: '1px solid rgba(244,180,0,0.4)', color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
            >
              {categories.map((c) => <option key={c} value={c}>CATEGORY: {c}</option>)}
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-3 py-2 text-xs outline-none"
              style={{ backgroundColor: '#3D000D', border: '1px solid rgba(244,180,0,0.4)', color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
            >
              {['All', 'High', 'Medium', 'Low'].map((p) => <option key={p} value={p}>PRIORITY: {p}</option>)}
            </select>
            <div className="flex items-center gap-2 ml-auto text-xs" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
              <Filter size={12} />
              {filtered.length} results
            </div>
          </div>
        </TerminalPanel>

        {/* Main layout */}
        <div className="grid grid-cols-5 gap-6">
          {/* List */}
          <div className="col-span-2 space-y-2 max-h-[600px] overflow-y-auto">
            {filtered.map((ann) => (
              <button
                key={ann.id}
                onClick={() => setSelected(ann)}
                className="w-full text-left p-4 transition-all"
                style={{
                  backgroundColor: selected?.id === ann.id ? '#F4B400' : '#7A0019',
                  border: `2px solid ${selected?.id === ann.id ? '#D89A00' : ann.priority === 'High' ? 'rgba(248,113,113,0.4)' : 'rgba(244,180,0,0.3)'}`,
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span
                    className="text-xs font-bold leading-tight"
                    style={{ color: selected?.id === ann.id ? '#3D000D' : '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {ann.pinned && (
                      <Pin size={10} className="inline mr-1" />
                    )}
                    {ann.title}
                  </span>
                  <span
                    className="text-xs px-1 py-0.5 shrink-0"
                    style={{
                      backgroundColor: `${priorityColors[ann.priority]}20`,
                      color: selected?.id === ann.id ? '#3D000D' : priorityColors[ann.priority],
                      border: `1px solid ${priorityColors[ann.priority]}40`,
                      fontFamily: 'IBM Plex Mono, monospace',
                    }}
                  >
                    {ann.priority.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs"
                    style={{ color: selected?.id === ann.id ? 'rgba(61,0,13,0.7)' : categoryColors[ann.category], fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {ann.category}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: selected?.id === ann.id ? 'rgba(61,0,13,0.5)' : 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {formatTime(ann.timestamp)}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="col-span-3">
            {selected ? (
              <TerminalPanel title="ANNOUNCEMENT_DETAIL" subtitle={selected.id}>
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className="text-xs px-2 py-0.5"
                          style={{
                            backgroundColor: categoryColors[selected.category] + '20',
                            color: categoryColors[selected.category],
                            border: `1px solid ${categoryColors[selected.category]}40`,
                            fontFamily: 'IBM Plex Mono, monospace',
                          }}
                        >
                          {selected.category.toUpperCase()}
                        </span>
                        <span
                          className="text-xs px-2 py-0.5"
                          style={{
                            backgroundColor: priorityColors[selected.priority] + '20',
                            color: priorityColors[selected.priority],
                            border: `1px solid ${priorityColors[selected.priority]}40`,
                            fontFamily: 'IBM Plex Mono, monospace',
                          }}
                        >
                          PRIORITY: {selected.priority.toUpperCase()}
                        </span>
                        {selected.pinned && (
                          <span className="text-xs flex items-center gap-1" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                            <Pin size={10} /> PINNED
                          </span>
                        )}
                      </div>
                      <h2
                        className="text-xl font-black"
                        style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}
                      >
                        {selected.title}
                      </h2>
                    </div>
                  </div>

                  <div
                    className="p-4"
                    style={{ backgroundColor: '#5C0013', border: '1px solid rgba(244,180,0,0.3)' }}
                  >
                    <p className="text-sm leading-relaxed" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
                      {selected.body}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                    <div style={{ color: 'rgba(247,242,232,0.5)' }}>
                      FROM: <span style={{ color: '#F4B400' }}>{selected.author}</span>
                    </div>
                    <div style={{ color: 'rgba(247,242,232,0.5)' }}>
                      POSTED: {formatTime(selected.timestamp)}
                    </div>
                  </div>
                </div>
              </TerminalPanel>
            ) : (
              <div
                className="flex items-center justify-center h-64"
                style={{ border: '2px dashed rgba(244,180,0,0.3)', backgroundColor: '#7A0019' }}
              >
                <div className="text-center">
                  <Bell size={32} className="mx-auto mb-2" style={{ color: 'rgba(244,180,0,0.3)' }} />
                  <span className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
                    Select an announcement
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

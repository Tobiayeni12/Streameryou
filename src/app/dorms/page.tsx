'use client';

import { useState } from 'react';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { dorms } from '@/data/dorms';
import { students } from '@/data/students';
import { Building2, Trophy, Users, Zap, Target } from 'lucide-react';

export default function DormsPage() {
  const [selected, setSelected] = useState(dorms[0]);

  const dormStudents = students.filter((s) => s.dorm === selected.id);

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            DORM MANAGEMENT
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; 12 ACTIVE DORMS &nbsp;|&nbsp; 120 RESIDENTS &nbsp;|&nbsp; CAPACITY: FULL
          </div>
        </div>

        {/* Dorm Grid */}
        <div className="grid grid-cols-4 gap-3">
          {dorms.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelected(d)}
              className="text-left p-4 transition-all duration-200"
              style={{
                backgroundColor: selected.id === d.id ? '#F4B400' : '#7A0019',
                border: `3px solid ${selected.id === d.id ? '#D89A00' : 'rgba(244,180,0,0.4)'}`,
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div
                    className="text-lg font-black"
                    style={{ color: selected.id === d.id ? '#3D000D' : '#F4B400', fontFamily: 'Cinzel, serif' }}
                  >
                    DORM {d.id}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: selected.id === d.id ? 'rgba(61,0,13,0.7)' : 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {d.name}
                  </div>
                </div>
                <div
                  className="text-xs px-2 py-1 font-bold"
                  style={{
                    backgroundColor: d.teamColor + '30',
                    color: selected.id === d.id ? '#3D000D' : d.teamColor,
                    border: `1px solid ${d.teamColor}60`,
                  }}
                >
                  #{d.id}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: selected.id === d.id ? 'rgba(61,0,13,0.7)' : 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {d.residents}/10 residents
                </span>
                <span style={{ color: selected.id === d.id ? '#3D000D' : '#F4B400', fontFamily: 'IBM Plex Mono, monospace', fontWeight: 'bold' }}>
                  {d.rankingScore.toLocaleString()}pts
                </span>
              </div>
              {/* Mini progress bar */}
              <div className="mt-2 w-full h-1 rounded" style={{ backgroundColor: selected.id === d.id ? 'rgba(61,0,13,0.2)' : 'rgba(244,180,0,0.2)' }}>
                <div
                  className="h-full rounded"
                  style={{
                    width: `${d.activityScore}%`,
                    backgroundColor: selected.id === d.id ? '#3D000D' : '#F4B400',
                  }}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Selected Dorm Detail */}
        <div className="grid grid-cols-3 gap-6">
          {/* Stats */}
          <div className="space-y-4">
            <div
              className="p-5"
              style={{ backgroundColor: '#7A0019', border: '3px solid #F4B400' }}
            >
              <div className="text-xs mb-2" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>ACTIVE DORM</div>
              <div className="text-3xl font-black mb-1" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>DORM {selected.id}</div>
              <div className="text-lg mb-2" style={{ color: '#F7F2E8', fontFamily: 'Cinzel, serif' }}>{selected.name}</div>
              <div
                className="inline-block px-3 py-1 text-xs font-bold mb-3"
                style={{ backgroundColor: selected.teamColor, color: '#fff', fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {selected.team}
              </div>
              <div className="text-xs italic" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                &quot;{selected.motto}&quot;
              </div>
            </div>

            {[
              { label: 'RANKING SCORE', value: selected.rankingScore.toLocaleString(), icon: <Trophy size={16} /> },
              { label: 'ACTIVITY SCORE', value: `${selected.activityScore}/100`, icon: <Zap size={16} /> },
              { label: 'CHALLENGE %', value: `${selected.challengeParticipation}%`, icon: <Target size={16} /> },
              { label: 'TOTAL WINS', value: selected.wins, icon: <Trophy size={16} /> },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 flex items-center justify-between"
                style={{ backgroundColor: '#7A0019', border: '2px solid rgba(244,180,0,0.4)' }}
              >
                <div className="flex items-center gap-2">
                  <span style={{ color: '#F4B400' }}>{stat.icon}</span>
                  <span className="text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>{stat.label}</span>
                </div>
                <span className="text-lg font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Residents */}
          <div>
            <TerminalPanel title="RESIDENT_LIST" subtitle={`${dormStudents.length} students`}>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {dormStudents.map((s, i) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between py-2 border-b"
                    style={{ borderColor: 'rgba(244,180,0,0.2)' }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>{i + 1}.</span>
                      <div>
                        <div className="text-xs font-bold" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>{s.username}</div>
                        <div className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>{s.creatorType}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold" style={{ color: '#F4B400' }}>{s.challengeScore.toLocaleString()}</div>
                      {s.username === selected.dormLeader && (
                        <div className="text-xs" style={{ color: '#F4B400' }}>LEADER</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            <TerminalPanel title="AMENITIES" subtitle="facilities">
              <div className="space-y-2">
                {selected.amenities.map((a, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 py-2 border-b"
                    style={{ borderColor: 'rgba(244,180,0,0.2)' }}
                  >
                    <Building2 size={12} style={{ color: '#F4B400' }} />
                    <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>{a}</span>
                  </div>
                ))}
              </div>
            </TerminalPanel>

            <TerminalPanel title="RECENT_ACTIVITY" subtitle="log">
              <div className="space-y-2">
                {selected.recentActivity.map((a, i) => (
                  <div
                    key={i}
                    className="flex gap-2 py-2 border-b"
                    style={{ borderColor: 'rgba(244,180,0,0.2)' }}
                  >
                    <span className="text-xs shrink-0" style={{ color: '#F4B400' }}>{'>'}</span>
                    <span className="text-xs" style={{ color: 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}>{a}</span>
                  </div>
                ))}
              </div>
            </TerminalPanel>

            {/* Rank comparison */}
            <TerminalPanel title="CAMPUS_RANKING" subtitle="vs all dorms">
              <div className="space-y-2">
                {dorms.slice(0, 5).map((d) => (
                  <div key={d.id} className="space-y-1">
                    <div className="flex justify-between text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                      <span style={{ color: d.id === selected.id ? '#F4B400' : 'rgba(247,242,232,0.6)' }}>
                        {d.id === selected.id ? '► ' : '  '}DORM {d.id}
                      </span>
                      <span style={{ color: '#F4B400' }}>{d.rankingScore.toLocaleString()}</span>
                    </div>
                    <div className="h-1 rounded" style={{ backgroundColor: 'rgba(244,180,0,0.2)' }}>
                      <div
                        className="h-full rounded"
                        style={{
                          width: `${(d.rankingScore / 10000) * 100}%`,
                          backgroundColor: d.id === selected.id ? '#F4B400' : 'rgba(244,180,0,0.4)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

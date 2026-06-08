'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { students, CreatorType } from '@/data/students';
import { Search, Filter, ChevronUp, ChevronDown, ExternalLink } from 'lucide-react';

const creatorTypes: CreatorType[] = ['Gaming', 'IRL', 'Comedy', 'Reaction', 'Sports', 'Lifestyle', 'Education', 'Music'];
const statusOptions = ['All', 'Active', 'Honor Roll', 'On Leave', 'Probation'];
const teamOptions = ['All', 'Team Red', 'Team Gold', 'Team Black', 'Team White', 'Team Blue', 'Team Green'];

const statusColors: Record<string, string> = {
  Active: '#4ade80',
  'Honor Roll': '#F4B400',
  'On Leave': '#94a3b8',
  Probation: '#f87171',
};

const typeColors: Record<string, string> = {
  Gaming: '#60a5fa',
  IRL: '#4ade80',
  Comedy: '#fb923c',
  Reaction: '#f87171',
  Sports: '#a3e635',
  Lifestyle: '#e879f9',
  Education: '#38bdf8',
  Music: '#fbbf24',
};

function formatFollowers(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

type SortKey = 'name' | 'followers' | 'challengeScore' | 'attendanceRate' | 'gpa';

export default function StudentsPage() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterTeam, setFilterTeam] = useState('All');
  const [sortKey, setSortKey] = useState<SortKey>('challengeScore');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filtered = useMemo(() => {
    let result = students.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.username.toLowerCase().includes(search.toLowerCase());
      const matchType = filterType === 'All' || s.creatorType === filterType;
      const matchStatus = filterStatus === 'All' || s.status === filterStatus;
      const matchTeam = filterTeam === 'All' || s.team === filterTeam;
      return matchSearch && matchType && matchStatus && matchTeam;
    });
    result.sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === 'string' && typeof vb === 'string') {
        return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      return sortDir === 'asc' ? (va as number) - (vb as number) : (vb as number) - (va as number);
    });
    return result;
  }, [search, filterType, filterStatus, filterTeam, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (sortKey !== k) return null;
    return sortDir === 'asc' ? <ChevronUp size={10} /> : <ChevronDown size={10} />;
  }

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-black tracking-widest mb-1" style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}>
            STUDENT DIRECTORY
          </h1>
          <div className="text-xs" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
            &gt; {filtered.length} OF {students.length} STUDENTS DISPLAYED
          </div>
        </div>

        {/* Search & Filters */}
        <TerminalPanel title="SEARCH_AND_FILTER" subtitle="directory access">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-48">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'rgba(247,242,232,0.5)' }} />
              <input
                type="text"
                placeholder="SEARCH BY NAME OR USERNAME..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-transparent outline-none"
                style={{
                  border: '1px solid rgba(244,180,0,0.4)',
                  color: '#F7F2E8',
                  fontFamily: 'IBM Plex Mono, monospace',
                  backgroundColor: 'rgba(61,0,13,0.5)',
                }}
              />
            </div>
            {[
              { label: 'TYPE', value: filterType, setter: setFilterType, options: ['All', ...creatorTypes] },
              { label: 'STATUS', value: filterStatus, setter: setFilterStatus, options: statusOptions },
              { label: 'TEAM', value: filterTeam, setter: setFilterTeam, options: teamOptions },
            ].map((f) => (
              <select
                key={f.label}
                value={f.value}
                onChange={(e) => f.setter(e.target.value)}
                className="px-3 py-2 text-xs outline-none"
                style={{
                  border: '1px solid rgba(244,180,0,0.4)',
                  color: '#F4B400',
                  fontFamily: 'IBM Plex Mono, monospace',
                  backgroundColor: '#3D000D',
                }}
              >
                {f.options.map((o) => <option key={o} value={o}>{f.label}: {o}</option>)}
              </select>
            ))}
          </div>
        </TerminalPanel>

        {/* Table */}
        <TerminalPanel title="STUDENT_RECORDS" subtitle={`${filtered.length} entries`} noPadding>
          <div className="overflow-x-auto">
            <table className="w-full text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(244,180,0,0.4)', backgroundColor: '#5C0013' }}>
                  {[
                    { key: 'id', label: 'ID' },
                    { key: 'name', label: 'NAME', sortable: true },
                    { key: 'username', label: 'USERNAME' },
                    { key: 'creatorType', label: 'TYPE' },
                    { key: 'followers', label: 'FOLLOWERS', sortable: true },
                    { key: 'dorm', label: 'DORM' },
                    { key: 'team', label: 'TEAM' },
                    { key: 'challengeScore', label: 'SCORE', sortable: true },
                    { key: 'attendanceRate', label: 'ATTEND', sortable: true },
                    { key: 'status', label: 'STATUS' },
                    { key: 'actions', label: '' },
                  ].map((col) => (
                    <th
                      key={col.key}
                      className="text-left px-4 py-3 font-semibold tracking-widest"
                      style={{ color: '#F4B400', cursor: col.sortable ? 'pointer' : 'default' }}
                      onClick={() => col.sortable && toggleSort(col.key as SortKey)}
                    >
                      <div className="flex items-center gap-1">
                        {col.label}
                        {col.sortable && <SortIcon k={col.key as SortKey} />}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr
                    key={s.id}
                    style={{
                      borderBottom: '1px solid rgba(244,180,0,0.15)',
                      backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(61,0,13,0.3)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(244,180,0,0.1)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = i % 2 === 0 ? 'transparent' : 'rgba(61,0,13,0.3)')}
                  >
                    <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.4)' }}>{s.id}</td>
                    <td className="px-4 py-3 font-medium" style={{ color: '#F7F2E8' }}>{s.name}</td>
                    <td className="px-4 py-3" style={{ color: '#F4B400' }}>{s.username}</td>
                    <td className="px-4 py-3">
                      <span
                        className="px-2 py-0.5 rounded-sm text-xs"
                        style={{
                          backgroundColor: `${typeColors[s.creatorType]}20`,
                          color: typeColors[s.creatorType],
                          border: `1px solid ${typeColors[s.creatorType]}40`,
                        }}
                      >
                        {s.creatorType}
                      </span>
                    </td>
                    <td className="px-4 py-3" style={{ color: '#F7F2E8' }}>{formatFollowers(s.followers)}</td>
                    <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.7)' }}>DORM {s.dorm}</td>
                    <td className="px-4 py-3" style={{ color: 'rgba(247,242,232,0.7)' }}>{s.team}</td>
                    <td className="px-4 py-3 font-bold" style={{ color: '#F4B400' }}>{s.challengeScore.toLocaleString()}</td>
                    <td className="px-4 py-3" style={{ color: s.attendanceRate >= 90 ? '#4ade80' : s.attendanceRate >= 75 ? '#fbbf24' : '#f87171' }}>
                      {s.attendanceRate}%
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="px-2 py-0.5 text-xs"
                        style={{
                          color: statusColors[s.status],
                          border: `1px solid ${statusColors[s.status]}60`,
                          backgroundColor: `${statusColors[s.status]}15`,
                        }}
                      >
                        {s.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/students/${s.id}`}>
                        <ExternalLink size={12} style={{ color: 'rgba(244,180,0,0.6)' }} className="hover:text-yellow-400" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TerminalPanel>
      </div>
    </AppShell>
  );
}

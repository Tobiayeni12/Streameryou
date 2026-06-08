'use client';

import { use } from 'react';
import Link from 'next/link';
import AppShell from '@/components/AppShell';
import TerminalPanel from '@/components/TerminalPanel';
import { students } from '@/data/students';
import { ArrowLeft, Trophy, Users, Star, Calendar, CheckCircle } from 'lucide-react';

function formatFollowers(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

const typeColors: Record<string, string> = {
  Gaming: '#60a5fa', IRL: '#4ade80', Comedy: '#fb923c', Reaction: '#f87171',
  Sports: '#a3e635', Lifestyle: '#e879f9', Education: '#38bdf8', Music: '#fbbf24',
};

const statusColors: Record<string, string> = {
  Active: '#4ade80', 'Honor Roll': '#F4B400', 'On Leave': '#94a3b8', Probation: '#f87171',
};

export default function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <AppShell>
        <div className="p-6 text-center" style={{ color: '#7A0019', fontFamily: 'IBM Plex Mono, monospace' }}>
          Student not found.{' '}
          <Link href="/students" style={{ color: '#F4B400' }}>Back to directory</Link>
        </div>
      </AppShell>
    );
  }

  const typeColor = typeColors[student.creatorType] || '#F4B400';
  const statusColor = statusColors[student.status] || '#4ade80';

  return (
    <AppShell>
      <div className="p-6 space-y-6">
        {/* Back */}
        <Link
          href="/students"
          className="flex items-center gap-2 text-xs"
          style={{ color: 'rgba(122,0,25,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}
        >
          <ArrowLeft size={14} /> BACK TO DIRECTORY
        </Link>

        {/* Profile Header */}
        <div
          className="p-6 flex items-start gap-6"
          style={{ backgroundColor: '#7A0019', border: '2px solid #F4B400' }}
        >
          {/* Avatar */}
          <div
            className="w-24 h-24 flex items-center justify-center text-3xl font-black rounded-sm shrink-0"
            style={{
              backgroundColor: '#5C0013',
              border: '3px solid #F4B400',
              color: '#F4B400',
              fontFamily: 'Cinzel, serif',
            }}
          >
            {student.username.charAt(0)}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-black tracking-wider mb-1" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                  {student.name}
                </h1>
                <div className="text-lg mb-2" style={{ color: 'rgba(247,242,232,0.8)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  @{student.username}
                </div>
                <div className="flex items-center gap-3 text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                  <span style={{ color: 'rgba(247,242,232,0.5)' }}>{student.id}</span>
                  <span style={{ color: typeColor }}>{student.creatorType}</span>
                  <span style={{ color: statusColor }}>{student.status.toUpperCase()}</span>
                </div>
              </div>
              <div
                className="px-4 py-2 text-2xl font-black"
                style={{ backgroundColor: '#F4B400', color: '#3D000D', fontFamily: 'Cinzel, serif' }}
              >
                #{students.indexOf(student) + 1}
              </div>
            </div>
            <div className="mt-3 text-xs" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
              {student.bio}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'FOLLOWERS', value: formatFollowers(student.followers), icon: <Users size={16} /> },
            { label: 'CHALLENGE SCORE', value: student.challengeScore.toLocaleString(), icon: <Trophy size={16} /> },
            { label: 'ATTENDANCE', value: `${student.attendanceRate}%`, icon: <Calendar size={16} /> },
            { label: 'GPA', value: student.gpa.toFixed(1), icon: <Star size={16} /> },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4"
              style={{ backgroundColor: '#7A0019', border: '2px solid #F4B400' }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs tracking-widest" style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {stat.label}
                </span>
                <span style={{ color: '#F4B400' }}>{stat.icon}</span>
              </div>
              <div className="text-2xl font-black" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-6">
          <TerminalPanel title="STUDENT_PROFILE" subtitle="details">
            <div className="space-y-3 text-xs" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
              {[
                { label: 'STUDENT ID', value: student.id },
                { label: 'DORM ASSIGNMENT', value: `DORM ${student.dorm}` },
                { label: 'TEAM', value: student.team },
                { label: 'CREATOR TYPE', value: student.creatorType },
                { label: 'ENROLLMENT DATE', value: student.joinDate },
                { label: 'STATUS', value: student.status },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'rgba(244,180,0,0.2)' }}>
                  <span style={{ color: 'rgba(247,242,232,0.5)' }}>{item.label}</span>
                  <span style={{ color: '#F7F2E8' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </TerminalPanel>

          <TerminalPanel title="ACHIEVEMENTS" subtitle="earned">
            <div className="space-y-3">
              {student.achievements.map((a, i) => (
                <div key={i} className="flex items-center gap-3 py-2" style={{ borderBottom: '1px solid rgba(244,180,0,0.2)' }}>
                  <CheckCircle size={14} style={{ color: '#F4B400' }} />
                  <span className="text-xs" style={{ color: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>{a}</span>
                </div>
              ))}
              <div className="flex items-center gap-3 py-2">
                <CheckCircle size={14} style={{ color: 'rgba(247,242,232,0.3)' }} />
                <span className="text-xs" style={{ color: 'rgba(247,242,232,0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  More achievements unlocked through participation
                </span>
              </div>
            </div>
          </TerminalPanel>
        </div>

        {/* Social Links */}
        <TerminalPanel title="SOCIAL_PLATFORMS" subtitle="creator profiles">
          <div className="flex gap-4">
            {student.socialLinks.map((link) => (
              <div
                key={link.platform}
                className="px-4 py-3"
                style={{ backgroundColor: '#5C0013', border: '1px solid rgba(244,180,0,0.4)' }}
              >
                <div className="text-xs mb-1" style={{ color: 'rgba(247,242,232,0.5)', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {link.platform.toUpperCase()}
                </div>
                <div className="text-sm font-bold" style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                  {link.handle}
                </div>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>
    </AppShell>
  );
}

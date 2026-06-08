'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, GraduationCap, Building2, Trophy,
  BarChart3, Zap, Radio, Calendar, Bell, TrendingUp, Home, Shield
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'ADMISSIONS', icon: Home },
  { href: '/dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
  { href: '/command', label: 'COMMAND CENTER', icon: Radio },
  { href: '/students', label: 'STUDENT DIRECTORY', icon: Users },
  { href: '/professors', label: 'PROFESSOR PORTAL', icon: GraduationCap },
  { href: '/dorms', label: 'DORM MANAGEMENT', icon: Building2 },
  { href: '/challenges', label: 'CHALLENGE CENTER', icon: Trophy },
  { href: '/leaderboard', label: 'LEADERBOARD', icon: BarChart3 },
  { href: '/matchmaking', label: 'CREATOR MATCHING', icon: Zap },
  { href: '/events', label: 'EVENTS', icon: Calendar },
  { href: '/announcements', label: 'ANNOUNCEMENTS', icon: Bell },
  { href: '/analytics', label: 'ANALYTICS', icon: TrendingUp },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed left-0 top-0 h-full w-64 flex flex-col z-50"
      style={{ backgroundColor: '#3D000D', borderRight: '2px solid #F4B400' }}
    >
      {/* Logo */}
      <div className="p-5 border-b-2" style={{ borderColor: '#F4B400' }}>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 flex items-center justify-center font-bold text-sm"
            style={{
              background: 'linear-gradient(135deg, #F4B400, #D89A00)',
              color: '#3D000D',
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              fontFamily: 'Cinzel, serif',
            }}
          >
            SU
          </div>
          <div>
            <div className="text-xs font-bold tracking-widest" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
              STREAMER
            </div>
            <div className="text-xs font-bold tracking-widest" style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}>
              UNIVERSITY
            </div>
            <div className="text-xs mt-0.5" style={{ color: 'rgba(247,242,232,0.5)' }}>
              ADMIN SYSTEM
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="px-4 py-2 border-b" style={{ borderColor: 'rgba(244,180,0,0.3)', backgroundColor: 'rgba(244,180,0,0.05)' }}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs" style={{ color: 'rgba(247,242,232,0.7)' }}>SYSTEM_ONLINE</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded text-xs font-medium tracking-wider transition-all duration-200"
              style={{
                backgroundColor: isActive ? '#F4B400' : 'transparent',
                color: isActive ? '#3D000D' : 'rgba(247,242,232,0.75)',
                border: isActive ? 'none' : '1px solid transparent',
                fontFamily: 'IBM Plex Mono, monospace',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(244,180,0,0.15)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(244,180,0,0.3)';
                  (e.currentTarget as HTMLElement).style.color = '#F4B400';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                  (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
                  (e.currentTarget as HTMLElement).style.color = 'rgba(247,242,232,0.75)';
                }
              }}
            >
              <Icon size={14} />
              <span>{item.label}</span>
              {isActive && <span className="ml-auto text-xs">{'>'}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t" style={{ borderColor: 'rgba(244,180,0,0.3)' }}>
        <div className="flex items-center gap-2 mb-1">
          <Shield size={12} style={{ color: '#F4B400' }} />
          <span className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>ADMIN ACCESS</span>
        </div>
        <div className="text-xs" style={{ color: 'rgba(247,242,232,0.3)' }}>
          CLASS OF 2026<br />
          EST. 2026
        </div>
      </div>
    </aside>
  );
}

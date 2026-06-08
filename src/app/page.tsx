'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Crest from '@/components/Crest';

const stats = [
  { label: 'STUDENTS_ENROLLED', value: '120', suffix: '' },
  { label: 'PROFESSORS', value: '25', suffix: '' },
  { label: 'ACTIVE_DORMS', value: '12', suffix: '' },
  { label: 'CHALLENGES', value: '8', suffix: '' },
  { label: 'EVENTS', value: '32', suffix: '' },
];

const terminalLines = [
  '> INITIALIZING ADMISSIONS_PORT...',
  '> SYSTEM_STATUS: ONLINE',
  '> CLASS_OF_2026: LOADED',
  '> APPLICATIONS_OPEN: TRUE',
  '> STREAMING_LEVELS: MAXIMUM',
  '> WELCOME TO STREAMER UNIVERSITY',
];

export default function LandingPage() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [blinkVisible, setBlinkVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((v) => {
        if (v < terminalLines.length) return v + 1;
        clearInterval(timer);
        return v;
      });
    }, 400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setBlinkVisible((v) => !v), 600);
    return () => clearInterval(blink);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center py-12 px-4"
      style={{ backgroundColor: '#F7F2E8' }}
    >
      {/* Header band */}
      <div
        className="w-full max-w-4xl mb-8 px-6 py-2 flex items-center justify-between text-xs tracking-widest"
        style={{
          backgroundColor: '#7A0019',
          color: '#F4B400',
          fontFamily: 'IBM Plex Mono, monospace',
          border: '2px solid #F4B400',
        }}
      >
        <span>[ ADMISSIONS_PORT // OPEN ]</span>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#F4B400' }} />
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#D89A00' }} />
        </div>
      </div>

      {/* Main card */}
      <div
        className="w-full max-w-4xl overflow-hidden"
        style={{ border: '3px solid #F4B400', backgroundColor: '#7A0019' }}
      >
        {/* Top section */}
        <div className="flex flex-col items-center py-12 px-8" style={{ backgroundColor: '#5C0013' }}>
          <Crest size={90} className="mb-6" />
          <h1
            className="text-5xl font-black tracking-[0.15em] text-center mb-2"
            style={{ color: '#F4B400', fontFamily: 'Cinzel, serif', textShadow: '0 0 30px rgba(244,180,0,0.4)' }}
          >
            STREAMER UNIVERSITY
          </h1>
          <h2
            className="text-2xl font-bold tracking-[0.2em] text-center mb-2"
            style={{ color: '#F7F2E8', fontFamily: 'Cinzel, serif' }}
          >
            COMMAND CENTER
          </h2>
          <div
            className="text-sm tracking-widest text-center"
            style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}
          >
            INTERNAL ADMINISTRATION SYSTEM &nbsp;|&nbsp; CLASS OF 2026
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '2px', backgroundColor: '#F4B400' }} />

        {/* Stats row */}
        <div className="grid grid-cols-5" style={{ borderBottom: '2px solid #F4B400' }}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-center py-6 px-4"
              style={{
                borderRight: i < 4 ? '2px solid rgba(244,180,0,0.4)' : 'none',
              }}
            >
              <div
                className="text-3xl font-black"
                style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}
              >
                {s.value}
              </div>
              <div
                className="text-xs mt-1 tracking-widest text-center"
                style={{ color: 'rgba(247,242,232,0.6)', fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Terminal section */}
        <div className="p-8">
          <div
            className="rounded-sm p-6 mb-8"
            style={{ backgroundColor: '#3D000D', border: '2px solid rgba(244,180,0,0.4)' }}
          >
            <div className="space-y-2">
              {terminalLines.slice(0, visibleLines).map((line, i) => (
                <div
                  key={i}
                  className="text-sm"
                  style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  {line}
                </div>
              ))}
              {visibleLines < terminalLines.length && (
                <div className="flex items-center gap-1">
                  <span style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}>
                    {terminalLines[visibleLines]}
                  </span>
                  <span
                    className="inline-block w-2 h-4"
                    style={{
                      backgroundColor: '#F4B400',
                      opacity: blinkVisible ? 1 : 0,
                      transition: 'opacity 0.1s',
                    }}
                  />
                </div>
              )}
              {visibleLines >= terminalLines.length && (
                <div
                  className="mt-4 text-sm italic"
                  style={{ color: 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  &quot;This is where the next chapter begins. We can&apos;t wait to see your story unfold.&quot;
                  <br />
                  <span style={{ color: '#F4B400' }}>— Kai Cenat, Dean of Students</span>
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-center">
            <Link
              href="/dashboard"
              className="px-12 py-4 text-sm font-bold tracking-widest transition-all duration-200 inline-block text-center"
              style={{
                backgroundColor: '#F4B400',
                color: '#3D000D',
                fontFamily: 'IBM Plex Mono, monospace',
                border: '2px solid #D89A00',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#FFD700';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(244,180,0,0.5)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#F4B400';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              [ ENTER COMMAND CENTER &gt; ]
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="mt-6 text-xs tracking-widest"
        style={{ color: '#7A0019', fontFamily: 'Cinzel, serif' }}
      >
        STREAMER UNIVERSITY &nbsp;·&nbsp; EST. 2026 &nbsp;·&nbsp; AUTHORIZED PERSONNEL ONLY
      </div>
    </div>
  );
}

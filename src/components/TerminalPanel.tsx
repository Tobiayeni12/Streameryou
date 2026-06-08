'use client';

import { ReactNode } from 'react';

interface TerminalPanelProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  headerExtra?: ReactNode;
  noPadding?: boolean;
}

export default function TerminalPanel({
  title, subtitle, children, className = '', headerExtra, noPadding
}: TerminalPanelProps) {
  return (
    <div
      className={`rounded-sm overflow-hidden ${className}`}
      style={{ border: '2px solid #F4B400', backgroundColor: '#7A0019' }}
    >
      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{ backgroundColor: '#5C0013', borderBottom: '2px solid #F4B400' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#F4B400' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#D89A00' }} />
          </div>
          <span
            className="text-xs font-semibold tracking-widest"
            style={{ color: '#F4B400', fontFamily: 'IBM Plex Mono, monospace' }}
          >
            [ {title} ]
          </span>
          {subtitle && (
            <span className="text-xs" style={{ color: 'rgba(247,242,232,0.5)' }}>
              // {subtitle}
            </span>
          )}
        </div>
        {headerExtra}
      </div>
      <div className={noPadding ? '' : 'p-4'}>
        {children}
      </div>
    </div>
  );
}

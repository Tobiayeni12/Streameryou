'use client';

import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  change?: string;
  changePositive?: boolean;
  color?: string;
}

export default function StatCard({ label, value, icon, change, changePositive, color = '#7A0019' }: StatCardProps) {
  return (
    <div
      className="rounded-sm p-4 hover-lift transition-all duration-200"
      style={{ backgroundColor: color, border: '2px solid #F4B400' }}
    >
      <div className="flex items-start justify-between mb-3">
        <span
          className="text-xs tracking-widest font-medium"
          style={{ color: 'rgba(247,242,232,0.7)', fontFamily: 'IBM Plex Mono, monospace' }}
        >
          {label}
        </span>
        {icon && <div style={{ color: '#F4B400' }}>{icon}</div>}
      </div>
      <div
        className="text-3xl font-bold mb-1"
        style={{ color: '#F4B400', fontFamily: 'Cinzel, serif' }}
      >
        {value}
      </div>
      {change && (
        <div
          className="text-xs"
          style={{ color: changePositive ? '#4ade80' : '#f87171', fontFamily: 'IBM Plex Mono, monospace' }}
        >
          {changePositive ? '▲' : '▼'} {change}
        </div>
      )}
    </div>
  );
}

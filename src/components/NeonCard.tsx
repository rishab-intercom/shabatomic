import { type ReactNode, useState } from 'react';

interface NeonCardProps {
  title: string;
  children: ReactNode;
  color?: 'cyan' | 'pink' | 'purple' | 'green';
  icon?: string;
}

const colorMap = {
  cyan: { primary: '#00f5ff', shadow: 'rgba(0, 245, 255, 0.3)', bg: 'rgba(0, 245, 255, 0.05)' },
  pink: { primary: '#ff00e4', shadow: 'rgba(255, 0, 228, 0.3)', bg: 'rgba(255, 0, 228, 0.05)' },
  purple: { primary: '#b400ff', shadow: 'rgba(180, 0, 255, 0.3)', bg: 'rgba(180, 0, 255, 0.05)' },
  green: { primary: '#39ff14', shadow: 'rgba(57, 255, 20, 0.3)', bg: 'rgba(57, 255, 20, 0.05)' },
};

export default function NeonCard({ title, children, color = 'cyan', icon }: NeonCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const palette = colorMap[color];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isHovered ? palette.bg : 'rgba(26, 26, 46, 0.8)',
        backdropFilter: 'blur(12px)',
        border: `1px solid ${isHovered ? palette.primary : 'rgba(255, 255, 255, 0.06)'}`,
        borderRadius: '16px',
        padding: '28px',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: isHovered
          ? `0 0 30px ${palette.shadow}, inset 0 0 30px ${palette.shadow}`
          : '0 4px 20px rgba(0, 0, 0, 0.3)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'default',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        {icon && <span style={{ fontSize: '28px' }}>{icon}</span>}
        <h3
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: '1.1rem',
            fontWeight: 700,
            color: isHovered ? palette.primary : '#e0e0ff',
            textShadow: isHovered ? `0 0 20px ${palette.shadow}` : 'none',
            transition: 'all 0.4s ease',
            letterSpacing: '1px',
          }}
        >
          {title}
        </h3>
      </div>
      <div
        style={{
          color: '#aaaacc',
          fontSize: '0.92rem',
          lineHeight: 1.7,
        }}
      >
        {children}
      </div>
    </div>
  );
}

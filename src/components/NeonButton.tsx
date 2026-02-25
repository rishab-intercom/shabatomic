import { type ReactNode, useState } from 'react';

interface NeonButtonProps {
  children: ReactNode;
  color?: 'cyan' | 'pink' | 'purple' | 'green';
  onClick?: () => void;
  variant?: 'solid' | 'outline';
}

const colorMap = {
  cyan: '#00f5ff',
  pink: '#ff00e4',
  purple: '#b400ff',
  green: '#39ff14',
};

export default function NeonButton({
  children,
  color = 'cyan',
  onClick,
  variant = 'solid',
}: NeonButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const neonColor = colorMap[color];

  const baseStyles: React.CSSProperties = {
    fontFamily: "'Orbitron', monospace",
    fontSize: '0.85rem',
    fontWeight: 700,
    letterSpacing: '2px',
    textTransform: 'uppercase',
    padding: '14px 32px',
    border: `2px solid ${neonColor}`,
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
  };

  const solidStyles: React.CSSProperties = {
    ...baseStyles,
    background: isHovered
      ? neonColor
      : `linear-gradient(135deg, ${neonColor}22, ${neonColor}08)`,
    color: isHovered ? '#0a0a0f' : neonColor,
    boxShadow: isHovered
      ? `0 0 40px ${neonColor}88, 0 0 80px ${neonColor}44, inset 0 0 20px ${neonColor}22`
      : `0 0 15px ${neonColor}33`,
    transform: isPressed ? 'scale(0.96)' : isHovered ? 'scale(1.02)' : 'scale(1)',
    textShadow: isHovered ? `0 0 10px ${neonColor}` : 'none',
  };

  const outlineStyles: React.CSSProperties = {
    ...baseStyles,
    background: isHovered ? `${neonColor}15` : 'transparent',
    color: neonColor,
    boxShadow: isHovered
      ? `0 0 25px ${neonColor}44, inset 0 0 15px ${neonColor}11`
      : 'none',
    transform: isPressed ? 'scale(0.96)' : isHovered ? 'scale(1.02)' : 'scale(1)',
  };

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      style={variant === 'solid' ? solidStyles : outlineStyles}
    >
      {children}
    </button>
  );
}

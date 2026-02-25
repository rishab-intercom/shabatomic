interface GlitchTextProps {
  text: string;
  size?: string;
}

/**
 * Text with a neon-glow + subtle glitch animation.
 * The glitch is created via CSS clip-path on pseudo-element-like layers.
 */
export default function GlitchText({ text, size = '4rem' }: GlitchTextProps) {
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* Shadow layer (behind) */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          fontFamily: "'Orbitron', monospace",
          fontSize: size,
          fontWeight: 900,
          color: '#ff00e4',
          opacity: 0.5,
          filter: 'blur(8px)',
          animation: 'glitch-shadow 3s ease-in-out infinite',
          userSelect: 'none',
        }}
      >
        {text}
      </span>
      {/* Main text */}
      <span
        style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: size,
          fontWeight: 900,
          background: 'linear-gradient(135deg, #00f5ff 0%, #b400ff 50%, #ff00e4 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          position: 'relative',
          zIndex: 1,
          textShadow: 'none',
          animation: 'glitch-text 4s ease-in-out infinite',
        }}
      >
        {text}
      </span>
      <style>{`
        @keyframes glitch-shadow {
          0%, 100% { transform: translate(0, 0); }
          20% { transform: translate(-2px, 1px); }
          40% { transform: translate(2px, -1px); }
          60% { transform: translate(-1px, -1px); }
          80% { transform: translate(1px, 2px); }
        }
        @keyframes glitch-text {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.2); }
          92% { filter: brightness(1); }
          93% { filter: brightness(1.5); }
          94% { filter: brightness(0.8); }
          95% { filter: brightness(1.3); }
          96% { filter: brightness(1); }
        }
      `}</style>
    </div>
  );
}

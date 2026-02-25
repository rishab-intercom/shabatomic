import { useState, useEffect } from 'react';
import Intercom from '@intercom/messenger-js-sdk';
import WaveBackground from './components/WaveBackground';
import FloatingOrbs from './components/FloatingOrbs';
import ParticleField from './components/ParticleField';
import GlitchText from './components/GlitchText';
import NeonCard from './components/NeonCard';

const features = [
  {
    title: 'Fin AI Agent',
    icon: '\u{1F916}',
    color: 'cyan' as const,
    description:
      'AI-first customer support that actually resolves issues, not just deflects them. Fin handles complex queries end-to-end so your team focuses on what matters.',
  },
  {
    title: 'Helpdesk',
    icon: '\u{1F4EC}',
    color: 'pink' as const,
    description:
      'A modern shared inbox that brings every conversation into one place. Tickets, live chat, email, and social \u2014 all unified with powerful automation built in.',
  },
  {
    title: 'Messenger',
    icon: '\u{1F4AC}',
    color: 'purple' as const,
    description:
      'In-app messaging that feels native to your product. Proactive support, onboarding tours, and real-time chat \u2014 right where your users already are.',
  },
  {
    title: 'Knowledge Hub',
    icon: '\u{1F4D6}',
    color: 'green' as const,
    description:
      'Self-serve help center that powers both your customers and Fin. Write once, and your content instantly trains AI and serves search results.',
  },
];

function Jumpscare({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Instant black -> face at 30ms -> strobe at 60ms -> done at 800ms
    const t1 = setTimeout(() => setPhase(1), 30);
    const t2 = setTimeout(() => setPhase(2), 60);
    const t3 = setTimeout(() => setPhase(3), 700);
    const t4 = setTimeout(() => onDone(), 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onDone]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: phase === 3 ? 'scare-fade-out 0.3s ease-out forwards' : undefined,
        pointerEvents: phase === 3 ? 'none' : 'auto',
      }}
    >
      {/* Strobe flash layer */}
      {phase >= 2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            animation: 'scare-strobe 0.05s steps(1) infinite',
            zIndex: 1,
          }}
        />
      )}
      {/* Giant face */}
      {phase >= 1 && (
        <div
          style={{
            fontSize: 'min(90vw, 90vh)',
            lineHeight: 1,
            animation: 'scare-slam 0.08s ease-out forwards, scare-shake 0.04s linear infinite',
            filter: 'drop-shadow(0 0 60px #ff0000) drop-shadow(0 0 120px #ff0000) drop-shadow(0 0 200px #ff0000)',
            userSelect: 'none',
            zIndex: 2,
          }}
        >
          {'\u{1F479}'}
        </div>
      )}
      {/* Text */}
      {phase >= 2 && (
        <div
          style={{
            position: 'absolute',
            fontFamily: "'Orbitron', monospace",
            fontSize: 'clamp(1.5rem, 6vw, 4rem)',
            color: '#ff0000',
            bottom: '8%',
            letterSpacing: '10px',
            fontWeight: 900,
            textShadow: '0 0 30px #ff0000, 0 0 60px #ff0000, 0 0 100px #ff0000',
            animation: 'scare-shake 0.03s linear infinite',
            zIndex: 3,
          }}
        >
          BOO
        </div>
      )}
      <style>{`
        @keyframes scare-shake {
          0% { transform: translate(-8px, -8px) rotate(-2deg); }
          25% { transform: translate(8px, 6px) rotate(2deg); }
          50% { transform: translate(-6px, 8px) rotate(-1.5deg); }
          75% { transform: translate(6px, -6px) rotate(1.5deg); }
          100% { transform: translate(-8px, -8px) rotate(-2deg); }
        }
        @keyframes scare-slam {
          from { transform: scale(3); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes scare-strobe {
          0% { background: rgba(255, 0, 0, 0.6); }
          50% { background: rgba(255, 255, 255, 0.9); }
        }
        @keyframes scare-fade-out {
          from { opacity: 1; }
          to { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const [jumpscareActive, setJumpscareActive] = useState(false);

  useEffect(() => {
    Intercom({
      app_id: import.meta.env.VITE_INTERCOM_APP_ID,
    });
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {jumpscareActive && (
        <Jumpscare onDone={() => setJumpscareActive(false)} />
      )}
      {/* Background layers */}
      <FloatingOrbs />
      <WaveBackground />
      <ParticleField />

      {/* Grid overlay for cyberpunk feel */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0, 245, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero section */}
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '40px 20px',
            textAlign: 'center',
            gap: '32px',
          }}
        >
          <div style={{ animation: 'fade-in-up 0.8s ease-out' }}>
            <GlitchText text="SHABATOMIC" size="clamp(2.5rem, 8vw, 5rem)" />
          </div>
        </section>

        {/* Separator neon line */}
        <div
          style={{
            width: '200px',
            height: '2px',
            margin: '0 auto',
            background: 'linear-gradient(90deg, transparent, #00f5ff, #b400ff, #ff00e4, transparent)',
            boxShadow: '0 0 15px rgba(0, 245, 255, 0.5)',
          }}
        />

        {/* Features section */}
        <section
          style={{
            maxWidth: '1000px',
            margin: '0 auto',
            padding: '80px 20px',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '48px', animation: 'fade-in-up 0.6s ease-out' }}>
            <GlitchText text="OUR STACK" size="clamp(2rem, 5vw, 3rem)" />
            <p style={{ color: '#8888aa', marginTop: '16px', fontSize: '1.05rem' }}>
              The tools we trust to deliver exceptional customer experiences.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {features.map((f, i) => (
              <div
                key={f.title}
                style={{ animation: `fade-in-up 0.5s ease-out ${i * 0.1}s both` }}
              >
                <NeonCard title={f.title} color={f.color} icon={f.icon}>
                  {f.description}
                </NeonCard>
              </div>
            ))}
          </div>
        </section>

        {/* Jumpscare button */}
        <div style={{ textAlign: 'center', paddingBottom: '80px' }}>
          <button
            onClick={() => setJumpscareActive(true)}
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '3px',
              padding: '12px 28px',
              background: 'transparent',
              color: '#444',
              border: '1px solid #333',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ff0000';
              e.currentTarget.style.borderColor = '#ff0000';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(255,0,0,0.3)';
              e.currentTarget.style.textShadow = '0 0 10px rgba(255,0,0,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#444';
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.textShadow = 'none';
            }}
          >
            JUMPSCARE
          </button>
        </div>
      </div>

      {/* Global animations */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

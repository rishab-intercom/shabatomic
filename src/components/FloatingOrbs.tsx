/**
 * Ambient floating orbs that add depth to the background.
 * Uses CSS animations for GPU-accelerated movement.
 */
export default function FloatingOrbs() {
  const orbs = [
    { size: 300, color: 'rgba(0, 245, 255, 0.06)', x: '10%', y: '20%', duration: 25 },
    { size: 400, color: 'rgba(255, 0, 228, 0.05)', x: '70%', y: '10%', duration: 30 },
    { size: 250, color: 'rgba(180, 0, 255, 0.06)', x: '80%', y: '60%', duration: 20 },
    { size: 350, color: 'rgba(77, 77, 255, 0.05)', x: '20%', y: '70%', duration: 35 },
    { size: 200, color: 'rgba(57, 255, 20, 0.04)', x: '50%', y: '40%', duration: 28 },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {orbs.map((orb, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
            filter: 'blur(40px)',
            animation: `float-orb-${i} ${orb.duration}s ease-in-out infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes float-orb-0 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(30px, -50px); }
          50% { transform: translate(-20px, -30px); }
          75% { transform: translate(40px, 20px); }
        }
        @keyframes float-orb-1 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-40px, 30px); }
          50% { transform: translate(20px, 50px); }
          75% { transform: translate(-30px, -20px); }
        }
        @keyframes float-orb-2 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(50px, 20px); }
          50% { transform: translate(-30px, -40px); }
          75% { transform: translate(20px, 30px); }
        }
        @keyframes float-orb-3 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-20px, -40px); }
          50% { transform: translate(40px, 20px); }
          75% { transform: translate(-50px, 30px); }
        }
        @keyframes float-orb-4 {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(30px, -30px); }
          66% { transform: translate(-30px, 30px); }
        }
      `}</style>
    </div>
  );
}

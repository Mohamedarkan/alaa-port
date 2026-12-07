import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const FLOORS = ['04', '03', '02', '01', 'G'];
const DIAL_ANGLES = [-64, -32, 0, 32, 64];

export default function ElevatorRevealSection({ profile }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.38 });

  const [stage, setStage] = useState('closed');
  const [floorIdx, setFloorIdx] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const hasAutoPlayedRef = useRef(false);

  const runArrivalSequence = () => {
    setStage('arriving');
    setFloorIdx(0);

    const t1 = setTimeout(() => setFloorIdx(1), 120);
    const t2 = setTimeout(() => setFloorIdx(2), 240);
    const t3 = setTimeout(() => setFloorIdx(3), 360);
    const t4 = setTimeout(() => {
      setFloorIdx(4);
      setStage('seam');
    }, 480);
    const t5 = setTimeout(() => {
      setStage('open');
    }, 680);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  };

  useEffect(() => {
    if (isInView && !hasAutoPlayedRef.current) {
      hasAutoPlayedRef.current = true;
      return runArrivalSequence();
    }
  }, [isInView]);

  const handleCallButton = () => {
    if (stage === 'open') {
      setStage('closed');
      setTimeout(() => {
        runArrivalSequence();
      }, 950);
    } else if (stage === 'closed') {
      runArrivalSequence();
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const isOpen = stage === 'open';
  const isSeam = stage === 'seam';

  return (
    <section
      ref={sectionRef}
      className="arch-chapter elevator-auto-chapter"
      id="elevator-shaft"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="chapter-meta-bar">
        <div className="meta-left">
          <span className="meta-index">03 / ARRIVAL</span>
        </div>
        <div className="meta-right">
          <span className="meta-arabic" lang="ar">حُضُور</span>
        </div>
      </div>

      <div className="elevator-architectural-grid">
        {/* Left Column: Alaa's Real Interests (Simple & Clean) */}
        <div className="elevator-side-col left-shaft-col">
          <div className="shaft-cable-diagram" aria-hidden="true">
            <div className="cable-strand" />
            <div className="cable-strand dashed" />
            <div className="cable-strand" />
          </div>
          <div className="elevator-spec-card">
            <span className="marg-label">INTERESTS</span>
            <div className="interests-clean-list">
              {profile.interests.map((item) => (
                <span key={item} className="marg-val">{item}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Center Elevator Portal */}
        <div className="elevator-portal-assembly">
          <div className="elevator-transom">
            <svg className="transom-dial-svg" viewBox="0 0 420 92" fill="none">
              <rect x="2" y="2" width="416" height="88" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
              <rect x="8" y="8" width="404" height="76" stroke="var(--ink)" strokeWidth="0.6" />
              <path d="M 130 74 A 80 62 0 0 1 290 74" stroke="var(--ink)" strokeWidth="1.4" fill="none" />
              <path d="M 142 74 A 68 50 0 0 1 278 74" stroke="var(--ink)" strokeWidth="0.5" strokeDasharray="2 3" fill="none" />

              {FLOORS.map((fl, i) => {
                const angleRad = ((-64 + i * 32) * Math.PI) / 180;
                const tx = 210 + Math.sin(angleRad) * 62;
                const ty = 72 - Math.cos(angleRad) * 48;
                const active = floorIdx === i;
                return (
                  <text
                    key={fl}
                    x={tx}
                    y={ty}
                    textAnchor="middle"
                    fill="var(--ink)"
                    fontSize={active ? '10.5' : '8.5'}
                    fontFamily="var(--font-mono)"
                    fontWeight={active ? '700' : '400'}
                    opacity={active ? '1' : '0.45'}
                  >
                    {fl}
                  </text>
                );
              })}

              <motion.g
                animate={{ rotate: DIAL_ANGLES[floorIdx] }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: '210px', originY: '74px' }}
              >
                <line x1="210" y1="74" x2="210" y2="26" stroke="var(--ink)" strokeWidth="2" />
                <polygon points="210,20 206,30 214,30" fill="var(--ink)" />
              </motion.g>
              <circle cx="210" cy="74" r="5" fill="var(--ink)" />

              <text x="26" y="49" fill="var(--ink)" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
                ALAA
              </text>
              <text x="394" y="49" textAnchor="end" fill="var(--ink)" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
                {FLOORS[floorIdx]}
              </text>
            </svg>
          </div>

          <div className="elevator-doorway-frame">
            <motion.div
              className="elevator-cabin-interior"
              animate={{
                scale: isOpen ? 1.0 : 1.06,
                opacity: isOpen || isSeam ? 1 : 0.7,
              }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.img
                src="/lookbook/elevator-clean-bg.jpg"
                alt="Elevator interior"
                className="elevator-clean-bg-img"
                animate={{
                  x: pointer.x * -6,
                  y: pointer.y * -4,
                }}
                transition={{ type: 'spring', stiffness: 100, damping: 22 }}
                draggable={false}
              />

              <div className="elevator-subject-wall-shadow" aria-hidden="true" />

              <motion.div
                className="elevator-cutout-subject-wrap"
                animate={{
                  x: pointer.x * 7,
                  y: pointer.y * 4,
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              >
                <img
                  src="/lookbook/alaa-elevator-cutout.png"
                  alt="Alaa"
                  className="elevator-cutout-subject-img"
                  draggable={false}
                />
              </motion.div>

              <div className="elevator-overhead-lightwrap" aria-hidden="true" />
            </motion.div>

            <motion.div
              className="elevator-seam-beam"
              animate={{
                opacity: isSeam ? 1 : 0,
                scaleY: isSeam ? 1 : 0.2,
              }}
              transition={{ duration: 0.22 }}
              aria-hidden="true"
            />

            {/* Clean Minimalist Sliding Doors — Zero Clutter Labels */}
            <motion.div
              className="elevator-door-leaf left-leaf"
              initial={{ x: '0%' }}
              animate={{ x: isOpen ? '-102%' : '0%' }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <svg className="door-leaf-svg" viewBox="0 0 220 560" preserveAspectRatio="none">
                <rect x="0" y="0" width="220" height="560" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
                {[28, 56, 84, 112, 140, 168, 196].map((lx) => (
                  <line key={lx} x1={lx} y1="20" x2={lx} y2="540" stroke="var(--ink)" strokeWidth="0.45" opacity="0.2" />
                ))}
                <rect x="24" y="28" width="168" height="504" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
                <rect x="213" y="0" width="7" height="560" fill="var(--ink)" />
              </svg>
            </motion.div>

            <motion.div
              className="elevator-door-leaf right-leaf"
              initial={{ x: '0%' }}
              animate={{ x: isOpen ? '102%' : '0%' }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <svg className="door-leaf-svg" viewBox="0 0 220 560" preserveAspectRatio="none">
                <rect x="0" y="0" width="220" height="560" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
                {[24, 52, 80, 108, 136, 164, 192].map((lx) => (
                  <line key={lx} x1={lx} y1="20" x2={lx} y2="540" stroke="var(--ink)" strokeWidth="0.45" opacity="0.2" />
                ))}
                <rect x="28" y="28" width="168" height="504" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
                <rect x="0" y="0" width="7" height="560" fill="var(--ink)" />
              </svg>
            </motion.div>
          </div>

          <div className="elevator-sill-plate" aria-hidden="true" />
        </div>

        {/* Right Call Button */}
        <div className="elevator-side-col right-call-col">
          <div className="wall-call-box">
            <span className="call-box-screw top" />
            <button
              type="button"
              className={`elevator-call-btn ${isOpen ? 'lit' : ''}`}
              onClick={handleCallButton}
              aria-label="Toggle elevator doors"
              title="Open / Close Doors"
            >
              <span>{isOpen ? '◀▶' : '▼'}</span>
            </button>
            <span className="call-box-sub">DOORS</span>
            <span className="call-box-screw bottom" />
          </div>
        </div>
      </div>
    </section>
  );
}

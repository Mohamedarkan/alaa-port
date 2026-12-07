import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AZIMUTH_TICKS = Array.from({ length: 72 }, (_, i) => i * 5);

export default function SolarMeridianSection({ profile }) {
  const sectionRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const sunY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [65, -18, -55]);
  const sunRotateZ = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const ringTiltX = useTransform(scrollYProgress, [0.1, 0.85], [68, 48]);
  const ringTiltY = useTransform(scrollYProgress, [0.1, 0.85], [-26, 28]);
  const cutoutY = useTransform(scrollYProgress, [0.1, 0.9], [28, -22]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      className="arch-chapter solar-meridian-chapter"
      id="solar-meridian"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <div className="chapter-meta-bar">
        <div className="meta-left">
          <span className="meta-index">04 / DUSK</span>
        </div>
        <div className="meta-right">
          <span className="meta-arabic" lang="ar">غُرُوب</span>
        </div>
      </div>

      <div className="solar-editorial-layout">
        {/* Simple, Grounded Human Copy */}
        <div className="solar-telemetry-panel">
          <span className="solar-kicker">BAQUBAH · DIYALA</span>
          <h2 className="solar-display-heading">
            GOLDEN
            <br />
            HOUR
          </h2>

          <div className="solar-metrics-row">
            <div className="solar-metric">
              <span className="marg-label">HOMETOWN</span>
              <span className="marg-val">{profile.hometown}</span>
            </div>
            <div className="solar-metric">
              <span className="marg-label">PROVINCE</span>
              <span className="marg-val">{profile.province}</span>
            </div>
          </div>
        </div>

        {/* 3-Layer Composite Stage: Sunset Backdrop -> 3D Armillary Sun -> Alaa Cutout */}
        <div className="solar-3d-stage">
          <span className="reg-mark tl">+</span>
          <span className="reg-mark tr">+</span>
          <span className="reg-mark bl">+</span>
          <span className="reg-mark br">+</span>

          <div className="solar-composite-viewport">
            <img
              src="/lookbook/sunset-horizon.jpg"
              alt="Sunset sky and palm trees"
              className="solar-backdrop-img"
              draggable={false}
            />
            <div className="solar-backdrop-vignette" aria-hidden="true" />

            <motion.div
              className="solar-armillary-rig"
              style={{ y: sunY }}
              animate={{
                x: pointer.x * -18,
                y: pointer.y * -14,
              }}
              transition={{ type: 'spring', stiffness: 90, damping: 18 }}
              aria-hidden="true"
            >
              <div className="solar-core-orb" />

              <motion.div
                className="armillary-ring ring-outer-3d"
                style={{ rotateX: ringTiltX, rotateY: ringTiltY }}
              />
              <div className="armillary-ring ring-equatorial-3d" />
              <div className="armillary-ring ring-meridian-3d" />

              <motion.svg
                className="solar-astrolabe-svg"
                viewBox="0 0 500 500"
                style={{ rotate: sunRotateZ }}
              >
                <defs>
                  <radialGradient id="solarCoronaGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF3D1" stopOpacity="0.95" />
                    <stop offset="38%" stopColor="#FF8C2B" stopOpacity="0.65" />
                    <stop offset="72%" stopColor="#D9381E" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#D9381E" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="250" cy="250" r="145" fill="url(#solarCoronaGrad)" />
                <circle cx="250" cy="250" r="222" fill="none" stroke="#FFF4DC" strokeWidth="0.9" opacity="0.72" />
                <circle cx="250" cy="250" r="190" fill="none" stroke="#FFF4DC" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.6" />
                <circle cx="250" cy="250" r="112" fill="none" stroke="#FFF4DC" strokeWidth="1.2" opacity="0.85" />

                {AZIMUTH_TICKS.map((deg) => {
                  const isMajor = deg % 30 === 0;
                  const isMedium = deg % 15 === 0;
                  const r1 = isMajor ? 118 : isMedium ? 178 : 210;
                  const r2 = isMajor ? 242 : 222;
                  return (
                    <line
                      key={deg}
                      x1="250"
                      y1={250 - r1}
                      x2="250"
                      y2={250 - r2}
                      stroke="#FFF6E5"
                      strokeWidth={isMajor ? '1.3' : '0.65'}
                      opacity={isMajor ? '0.9' : '0.5'}
                      transform={`rotate(${deg} 250 250)`}
                    />
                  );
                })}
              </motion.svg>
            </motion.div>

            <motion.div
              className="solar-foreground-cutout-wrap"
              style={{ y: cutoutY }}
              animate={{
                x: pointer.x * 10,
                y: pointer.y * 6,
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              <img
                src="/lookbook/alaa-sunset-cutout.png"
                alt="Alaa at dusk"
                className="solar-foreground-cutout"
                draggable={false}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

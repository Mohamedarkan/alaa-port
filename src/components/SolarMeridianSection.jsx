import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AZIMUTH_TICKS = Array.from({ length: 72 }, (_, i) => i * 5);

export default function SolarMeridianSection({ profile }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Pure 2D GPU-composited transforms only — zero preserve-3d Z-fighting, zero mousemove React re-renders
  const sunScrollY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [28, -4, -24]);
  const sunRotateZ = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={sectionRef}
      className="arch-chapter solar-meridian-chapter"
      id="solar-meridian"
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
        <div className="solar-telemetry-panel">
          <span className="solar-kicker">BAQUBAH · DIYALA</span>
          <h2 className="solar-display-heading">
            GOLDEN
            <br />
            HOUR
          </h2>

          <p className="first-person-voice">
            &ldquo;Hazel-green eyes in the evening light &mdash; raised under Diyala&rsquo;s palm skies.&rdquo;
          </p>

          <div className="solar-metrics-row">
            <div className="solar-metric">
              <span className="marg-label">EYES</span>
              <span className="marg-val">{profile.eyes}</span>
            </div>
            <div className="solar-metric">
              <span className="marg-label">HOME</span>
              <span className="marg-val">{profile.hometown}</span>
            </div>
          </div>
        </div>

        {/* Rock-Solid 2D Layered Composite Stage (Zero 3D Z-Clipping / Zero Flicker) */}
        <div className="solar-3d-stage">
          <span className="reg-mark tl">+</span>
          <span className="reg-mark tr">+</span>
          <span className="reg-mark bl">+</span>
          <span className="reg-mark br">+</span>

          <div className="solar-composite-viewport">
            {/* Plane 1: Original Dusk Photograph */}
            <img
              src="/lookbook/sunset-horizon.jpg"
              alt="Alaa at golden hour under Diyala palm skies"
              className="solar-backdrop-img"
              draggable={false}
            />
            <div className="solar-backdrop-vignette" aria-hidden="true" />

            {/* Plane 2: Pure 2D Astrolabe Sun Behind Alaa */}
            <motion.div className="solar-sun-scroll-layer" style={{ y: sunScrollY }} aria-hidden="true">
              <div className="solar-armillary-rig">
                <div className="solar-core-orb" />

                <motion.svg
                  className="solar-astrolabe-svg"
                  viewBox="0 0 500 500"
                  style={{ rotate: sunRotateZ }}
                >
                  <defs>
                    <radialGradient id="solarCoronaGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFF3D1" stopOpacity="0.92" />
                      <stop offset="38%" stopColor="#FF8C2B" stopOpacity="0.58" />
                      <stop offset="72%" stopColor="#D9381E" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#D9381E" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="250" cy="250" r="145" fill="url(#solarCoronaGrad)" />

                  {/* Pure 2D Orbital Ellipses (zero CSS preserve-3d Z-clipping) */}
                  <ellipse
                    cx="250"
                    cy="250"
                    rx="212"
                    ry="78"
                    fill="none"
                    stroke="#FFF4DC"
                    strokeWidth="1.2"
                    opacity="0.72"
                    transform="rotate(-24 250 250)"
                  />
                  <ellipse
                    cx="250"
                    cy="250"
                    rx="196"
                    ry="66"
                    fill="none"
                    stroke="#FFF4DC"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                    opacity="0.62"
                    transform="rotate(34 250 250)"
                  />

                  <circle cx="250" cy="250" r="222" fill="none" stroke="#FFF4DC" strokeWidth="0.9" opacity="0.7" />
                  <circle cx="250" cy="250" r="190" fill="none" stroke="#FFF4DC" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.55" />
                  <circle cx="250" cy="250" r="112" fill="none" stroke="#FFF4DC" strokeWidth="1.2" opacity="0.82" />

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
                        opacity={isMajor ? '0.88' : '0.48'}
                        transform={`rotate(${deg} 250 250)`}
                      />
                    );
                  })}
                </motion.svg>
              </div>
            </motion.div>

            {/* Plane 3: Foreground Cutout — Locked Static on Top Plane (Zero Flicker) */}
            <div className="solar-cutout-scroll-layer">
              <div className="solar-foreground-cutout-wrap">
                <img
                  src="/lookbook/alaa-sunset-cutout.png"
                  alt="Alaa at dusk"
                  className="solar-foreground-cutout"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

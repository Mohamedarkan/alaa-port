import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const STAIR_STEPS = [
  { idx: 1, y: 470, halfW: 138, riserH: 24 },
  { idx: 2, y: 506, halfW: 158, riserH: 26 },
  { idx: 3, y: 546, halfW: 182, riserH: 28 },
  { idx: 4, y: 590, halfW: 208, riserH: 31 },
  { idx: 5, y: 639, halfW: 238, riserH: 34 },
  { idx: 6, y: 694, halfW: 272, riserH: 38 },
  { idx: 7, y: 756, halfW: 312, riserH: 42 },
  { idx: 8, y: 825, halfW: 358, riserH: 48 },
];

export default function StaircaseAscentSection({ profile }) {
  const containerRef = useRef(null);
  const [stepNumber, setStepNumber] = useState(1);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const clamped = Math.max(0, Math.min(1, (v - 0.06) / 0.84));
    const idx = Math.min(7, Math.floor(clamped * 8));
    setStepNumber(idx + 1);
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [13, 6, 2]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 5]);
  const stageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.02]);

  const modelX = useTransform(scrollYProgress, [0.05, 0.5, 0.9], ['28px', '6px', '-14px']);
  const modelY = useTransform(
    scrollYProgress,
    [0.05, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92],
    ['108px', '72px', '42px', '14px', '-8px', '-24px', '-34px']
  );
  const modelScale = useTransform(scrollYProgress, [0.05, 0.5, 0.92], [0.76, 0.91, 1.04]);

  const poseAOpacity = useTransform(scrollYProgress, [0, 0.47, 0.56, 1], [1, 1, 0, 0]);
  const poseBOpacity = useTransform(scrollYProgress, [0, 0.47, 0.56, 1], [0, 0, 1, 1]);
  const blueprintDraw = useTransform(scrollYProgress, [0, 0.45], [0.35, 1]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseTilt({ x: -ny * 3.5, y: nx * 4.5 });
  };

  const handleMouseLeave = () => {
    setMouseTilt({ x: 0, y: 0 });
  };

  return (
    <section ref={containerRef} className="staircase-scroll-track" id="staircase-ascent">
      <div
        className="staircase-sticky-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="chapter-meta-bar sticky-meta">
          <div className="meta-left">
            <span className="meta-index">02 / STAIRWELL</span>
          </div>
          <div className="meta-right">
            <span className="meta-arabic" lang="ar">صُعُود</span>
          </div>
        </div>

        <div className="staircase-layout-grid">
          {/* Clean, Simple Side Info */}
          <div className="staircase-hud-panel">
            <div className="hud-step-counter">
              <span className="marg-label">STEP</span>
              <div className="hud-big-num">0{stepNumber}</div>
            </div>

            <div className="marginalia-block">
              <span className="marg-label">SKIN TONE</span>
              <span className="marg-val">{profile.skinTone}</span>
            </div>

            <div className="marginalia-block">
              <span className="marg-label">HAIR TYPE</span>
              <span className="marg-val">{profile.hair}</span>
            </div>
          </div>

          {/* Center 3D Perspective SVG Stairwell */}
          <div className="staircase-3d-perspective-viewport">
            <motion.div
              className="staircase-3d-rig"
              style={{
                rotateX,
                rotateY,
                scale: stageScale,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                x: mouseTilt.y * 2,
                y: mouseTilt.x * 2,
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              {/* LAYER 1: Back Stairwell SVG */}
              <svg
                className="stairwell-svg stairwell-back-svg"
                viewBox="0 0 900 940"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="24" y="20" width="852" height="900" stroke="var(--ink)" strokeWidth="1.5" />

                <motion.g style={{ pathLength: blueprintDraw }} opacity="0.28">
                  <line x1="24" y1="20" x2="312" y2="440" stroke="var(--ink)" strokeWidth="0.9" />
                  <line x1="876" y1="20" x2="588" y2="440" stroke="var(--ink)" strokeWidth="0.9" />
                  <line x1="312" y1="80" x2="312" y2="470" stroke="var(--ink)" strokeWidth="1" />
                  <line x1="588" y1="80" x2="588" y2="470" stroke="var(--ink)" strokeWidth="1" />
                  <line x1="588" y1="240" x2="876" y2="540" stroke="var(--ink)" strokeWidth="1.4" />
                </motion.g>

                {/* Clean Heritage Wall Frames */}
                <g className="stairwell-gallery-frames">
                  <rect x="195" y="64" width="102" height="74" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
                  <rect x="201" y="70" width="90" height="62" stroke="var(--ink)" strokeWidth="0.6" />
                  <text x="246" y="106" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" letterSpacing="2">
                    IRAQ · 1960
                  </text>

                  <rect x="318" y="62" width="268" height="78" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
                  <rect x="325" y="69" width="254" height="64" stroke="var(--ink)" strokeWidth="0.6" />
                  <path d="M335 120 Q395 78 452 120 T568 116" stroke="var(--ink)" strokeWidth="0.9" fill="none" opacity="0.65" />
                  <circle cx="452" cy="94" r="14" stroke="var(--ink)" strokeWidth="0.8" strokeDasharray="2 2" />

                  <rect x="245" y="156" width="310" height="72" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.2" />
                  <rect x="252" y="163" width="296" height="58" stroke="var(--ink)" strokeWidth="0.7" />
                  <text x="400" y="198" textAnchor="middle" fill="var(--ink)" fontSize="14" fontFamily="var(--font-arabic)" fontWeight="700">
                    دِيَالَى — بَعْقُوبَة
                  </text>
                </g>

                <line x1="120" y1="268" x2="650" y2="286" stroke="var(--ink)" strokeWidth="1.5" />

                {STAIR_STEPS.map((s, i) => {
                  const prevHalfW = i === 0 ? 120 : STAIR_STEPS[i - 1].halfW;
                  const prevY = i === 0 ? 442 : STAIR_STEPS[i - 1].y + STAIR_STEPS[i - 1].riserH;
                  const cx = 450;
                  const isCurrent = stepNumber === s.idx;

                  return (
                    <g key={s.idx}>
                      <polygon
                        points={`${cx - prevHalfW},${prevY} ${cx + prevHalfW},${prevY} ${cx + s.halfW},${s.y} ${cx - s.halfW},${s.y}`}
                        fill="var(--paper)"
                        stroke="var(--ink)"
                        strokeWidth={isCurrent ? '2' : '1.2'}
                      />
                      <rect
                        x={cx - s.halfW}
                        y={s.y}
                        width={s.halfW * 2}
                        height={s.riserH}
                        fill={isCurrent ? 'var(--ink)' : 'var(--paper)'}
                        fillOpacity={isCurrent ? '0.08' : '1'}
                        stroke="var(--ink)"
                        strokeWidth="1.4"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* LAYER 2: Alaa 2-Pose Cutout */}
              <motion.div
                className="stairwell-model-layer"
                style={{
                  x: modelX,
                  y: modelY,
                  scale: modelScale,
                }}
              >
                <div className="stairwell-cutout-stack">
                  <motion.img
                    src="/lookbook/alaa-stairs-a.png"
                    alt="Alaa ascending stairs"
                    className="stairwell-cutout-img"
                    style={{ opacity: poseAOpacity }}
                    draggable={false}
                  />
                  <motion.img
                    src="/lookbook/alaa-stairs-b.png"
                    alt="Alaa ascending stairs closer"
                    className="stairwell-cutout-img pose-b"
                    style={{ opacity: poseBOpacity }}
                    draggable={false}
                  />
                </div>
              </motion.div>

              {/* LAYER 3: Clean Foreground Landing Step & Iron Balustrade */}
              <svg
                className="stairwell-svg stairwell-front-svg"
                viewBox="0 0 900 940"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <polygon
                  points="74,845 826,845 868,886 32,886"
                  fill="var(--paper)"
                  stroke="var(--ink)"
                  strokeWidth="2"
                />
                <rect x="32" y="886" width="836" height="34" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />

                <g className="foreground-balustrade">
                  <rect x="218" y="408" width="18" height="150" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
                  <rect x="214" y="400" width="26" height="10" fill="var(--ink)" />
                  <polygon points="46,668 232,424 244,433 58,680" fill="var(--ink)" />
                  <line x1="54" y1="688" x2="238" y2="444" stroke="var(--ink)" strokeWidth="1.5" />

                  {[0, 1, 2, 3, 4].map((b) => {
                    const t = b / 4;
                    const bx = 68 + t * 150;
                    const topY = 650 - t * 205;
                    const botY = topY + 178;
                    return (
                      <g key={b}>
                        <line x1={bx} y1={topY} x2={bx} y2={botY} stroke="var(--ink)" strokeWidth="2.2" />
                        {b < 4 && (
                          <path
                            d={`M ${bx + 6} ${topY + 34} C ${bx + 26} ${topY + 18}, ${bx + 8} ${topY + 78}, ${bx + 28} ${topY + 64} C ${bx + 12} ${topY + 98}, ${bx + 30} ${topY + 128}, ${bx + 10} ${topY + 118}`}
                            stroke="var(--ink)"
                            strokeWidth="1.4"
                            fill="none"
                          />
                        )}
                      </g>
                    );
                  })}
                  <line x1="48" y1="838" x2="234" y2="594" stroke="var(--ink)" strokeWidth="2.4" />
                </g>
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

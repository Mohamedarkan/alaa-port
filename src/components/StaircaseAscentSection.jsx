import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

/**
 * Top-down high-angle stairwell geometry traced to Alaa's real stairwell camera angle:
 * Viewer stands on the TOP LANDING (bottom edge of frame, y = 878..920) looking DOWN
 * into the stairwell shaft toward the recessed LOWER TURN-LANDING (y = 608..666).
 *
 * Step 01 = lowest tread leaving the lower turn-landing (deepest in shaft).
 * Step 08 = widest foreground top-landing threshold closest to viewer's feet.
 * Zero front-facing risers (risers face away toward the lower landing); each higher
 * tread casts an overhanging bullnose shadow onto the lower tread beyond it.
 */
const TOP_DOWN_TREADS = [
  { idx: 1, yBack: 666, yFront: 688, xLeftBack: 246, xLeftFront: 235, xRightBack: 638, xRightFront: 649, shadowH: 6 },
  { idx: 2, yBack: 688, yFront: 713, xLeftBack: 235, xLeftFront: 218, xRightBack: 649, xRightFront: 661, shadowH: 7 },
  { idx: 3, yBack: 713, yFront: 740, xLeftBack: 218, xLeftFront: 194, xRightBack: 661, xRightFront: 675, shadowH: 8 },
  { idx: 4, yBack: 740, yFront: 770, xLeftBack: 194, xLeftFront: 162, xRightBack: 675, xRightFront: 690, shadowH: 9 },
  { idx: 5, yBack: 770, yFront: 803, xLeftBack: 162, xLeftFront: 124, xRightBack: 690, xRightFront: 707, shadowH: 10 },
  { idx: 6, yBack: 803, yFront: 839, xLeftBack: 124, xLeftFront: 80,  xRightBack: 707, xRightFront: 726, shadowH: 11 },
  { idx: 7, yBack: 839, yFront: 878, xLeftBack: 80,  xLeftFront: 36,  xRightBack: 726, xRightFront: 747, shadowH: 12 },
  { idx: 8, yBack: 878, yFront: 920, xLeftBack: 36,  xLeftFront: 24,  xRightBack: 747, xRightFront: 770, shadowH: 14 },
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

  // Subtle architectural camera settle — separated from mouse parallax wrapper
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [3.5, 1.5, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-2.5, 0, 2]);
  const stageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 1.015]);

  // Physically accurate top-down climb: starts deeper on lower treads (Step 03/04, smaller)
  // and climbs UP & CLOSER toward the foreground top landing (Step 07/08, larger)
  const modelX = useTransform(scrollYProgress, [0.05, 0.5, 0.92], ['4%', '1%', '-2%']);
  const modelY = useTransform(
    scrollYProgress,
    [0.05, 0.22, 0.4, 0.58, 0.76, 0.92],
    ['-26%', '-21%', '-15.5%', '-10%', '-4.5%', '0%']
  );
  const modelScale = useTransform(scrollYProgress, [0.05, 0.5, 0.92], [0.74, 0.87, 1.0]);

  const poseAOpacity = useTransform(scrollYProgress, [0, 0.47, 0.57, 1], [1, 1, 0, 0]);
  const poseBOpacity = useTransform(scrollYProgress, [0, 0.47, 0.57, 1], [0, 0, 1, 1]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseTilt({ x: -ny * 3, y: nx * 4 });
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

            <p className="first-person-voice">
              &ldquo;180 cm, dark curls, olive skin &mdash; built to move naturally in front of a lens.&rdquo;
            </p>

            <div className="marginalia-block">
              <span className="marg-label">SKIN &amp; HAIR</span>
              <span className="marg-val">{profile.skinTone} · {profile.hair}</span>
            </div>
          </div>

          {/* Center Top-Down 1-Point Perspective Stairwell */}
          <div className="staircase-3d-perspective-viewport">
            <motion.div
              className="staircase-3d-rig"
              style={{
                rotateX,
                rotateY,
                scale: stageScale,
              }}
            >
              <motion.div
                className="staircase-parallax-inner"
                animate={{
                  x: mouseTilt.y * 1.8,
                  y: mouseTilt.x * 1.8,
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 22 }}
              >
                {/* LAYER 1: Enclosed Top-Down Stairwell Shaft & Foreshortened Marble Treads */}
                <svg
                  className="stairwell-svg stairwell-back-svg"
                  viewBox="0 0 900 940"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Outer Architectural Frame */}
                  <rect x="24" y="20" width="852" height="900" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.6" />

                  {/* Right Side Wall Plane (Descending Stairwell Shaft Wall) */}
                  <polygon
                    points="664,20 876,20 876,920 770,920 638,666 626,608 664,608"
                    fill="var(--ink)"
                    fillOpacity="0.035"
                  />
                  {/* Vertical Back-Right Shaft Corner Seam */}
                  <line x1="664" y1="20" x2="664" y2="346" stroke="var(--ink)" strokeWidth="1.1" opacity="0.55" />
                  <line x1="626" y1="348" x2="626" y2="608" stroke="var(--ink)" strokeWidth="0.9" opacity="0.32" />

                  {/* Upper Back Wall Heritage Frames (Positioned high above dado ledge, clear of Alaa's head) */}
                  <g className="stairwell-gallery-frames">
                    <rect x="64" y="52" width="136" height="92" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
                    <rect x="71" y="59" width="122" height="78" stroke="var(--ink)" strokeWidth="0.6" />
                    <text x="132" y="102" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" letterSpacing="2">
                      IRAQ · 1960
                    </text>

                    <rect x="224" y="50" width="348" height="96" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
                    <rect x="232" y="58" width="332" height="80" stroke="var(--ink)" strokeWidth="0.6" />
                    <path d="M246 122 Q330 74 404 120 T548 114" stroke="var(--ink)" strokeWidth="0.95" fill="none" opacity="0.65" />
                    <circle cx="404" cy="92" r="15" stroke="var(--ink)" strokeWidth="0.8" strokeDasharray="2 2" />

                    <rect x="166" y="166" width="356" height="82" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.1" />
                    <rect x="174" y="174" width="340" height="66" stroke="var(--ink)" strokeWidth="0.7" />
                    <text x="344" y="213" textAnchor="middle" fill="var(--ink)" fontSize="14.5" fontFamily="var(--font-arabic)" fontWeight="700">
                      دِيَالَى — بَعْقُوبَة
                    </text>
                  </g>

                  {/* Horizontal Back-Wall Marble Dado Ledge turning onto Right Descending Wall */}
                  <polygon
                    points="24,324 664,344 664,354 24,334"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.3"
                  />
                  {/* Steeply Descending Right-Wall Marble Coping Ledge (Key Top-Down Depth Cue) */}
                  <polygon
                    points="664,344 678,344 876,862 876,896 664,354"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.4"
                  />

                  {/* Subtle Lower Shaft Floor-Slab Seam */}
                  <line x1="24" y1="486" x2="626" y2="504" stroke="var(--ink)" strokeWidth="0.8" opacity="0.28" />

                  {/* Open Dog-Leg Stairwell Void on Far Left (Lower flight dropping away beneath landing) */}
                  <polygon
                    points="24,596 252,596 246,666 24,872"
                    fill="var(--ink)"
                    fillOpacity="0.06"
                  />
                  {/* Glimpse of 2 lower-flight steps receding downward left of the turn-landing */}
                  <line x1="24" y1="642" x2="248" y2="642" stroke="var(--ink)" strokeWidth="0.9" opacity="0.35" />
                  <line x1="24" y1="678" x2="242" y2="678" stroke="var(--ink)" strokeWidth="0.9" opacity="0.35" />
                  <line x1="24" y1="718" x2="210" y2="718" stroke="var(--ink)" strokeWidth="0.9" opacity="0.3" />

                  {/* Recessed Flat Tiled Lower Turn-Landing (Bottom of this flight, y = 608..666) */}
                  <polygon
                    points="252,594 626,594 626,608 252,608"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.1"
                  />
                  <polygon
                    points="252,608 626,608 638,666 246,666"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.3"
                  />
                  {/* Lower Landing Marble Tile Seams */}
                  <line x1="376" y1="608" x2="374" y2="666" stroke="var(--ink)" strokeWidth="0.6" opacity="0.24" />
                  <line x1="502" y1="608" x2="506" y2="666" stroke="var(--ink)" strokeWidth="0.6" opacity="0.24" />
                  <line x1="249" y1="636" x2="632" y2="636" stroke="var(--ink)" strokeWidth="0.6" opacity="0.24" />
                  {/* Cast Shadow from Step 01's overhanging bullnose onto the Lower Turn-Landing */}
                  <polygon
                    points="247,659 636,659 638,666 246,666"
                    fill="var(--ink)"
                    fillOpacity="0.16"
                  />

                  {/* 8 Top-Down Foreshortened Marble Treads (Step 01 lowest -> Step 08 foreground top landing) */}
                  {TOP_DOWN_TREADS.map((t, i) => {
                    const isCurrent = stepNumber === t.idx;
                    const nextTread = TOP_DOWN_TREADS[i + 1];

                    return (
                      <g key={t.idx}>
                        {/* Flat Horizontal Marble Top Tread */}
                        <polygon
                          points={`${t.xLeftBack},${t.yBack} ${t.xRightBack},${t.yBack} ${t.xRightFront},${t.yFront} ${t.xLeftFront},${t.yFront}`}
                          fill="var(--paper)"
                          stroke="var(--ink)"
                          strokeWidth={isCurrent ? '2.1' : '1.3'}
                        />

                        {/* Active Step Editorial Highlight Tint on Horizontal Tread Surface */}
                        {isCurrent && (
                          <polygon
                            points={`${t.xLeftBack},${t.yBack} ${t.xRightBack},${t.yBack} ${t.xRightFront},${t.yFront} ${t.xLeftFront},${t.yFront}`}
                            fill="var(--ink)"
                            fillOpacity="0.085"
                          />
                        )}

                        {/* Bullnose Double-Edge Detail along Tread's Drop-Off Lip (yBack) */}
                        <line
                          x1={t.xLeftBack + 2}
                          y1={t.yBack + 3.5}
                          x2={t.xRightBack - 2}
                          y2={t.yBack + 3.5}
                          stroke="var(--ink)"
                          strokeWidth="0.65"
                          opacity="0.38"
                        />

                        {/* Subtle Marble Center Vein Seam */}
                        <line
                          x1={(t.xLeftBack + t.xRightBack) * 0.5}
                          y1={t.yBack}
                          x2={(t.xLeftFront + t.xRightFront) * 0.5}
                          y2={t.yFront}
                          stroke="var(--ink)"
                          strokeWidth="0.5"
                          opacity="0.15"
                        />

                        {/* Stepped Right-Wall Marble Skirting Block Anchoring Tread Flush to Right Wall */}
                        <polygon
                          points={`${t.xRightBack},${t.yBack} ${t.xRightBack},${t.yBack - 18} ${t.xRightFront},${t.yFront - 20} ${t.xRightFront},${t.yFront}`}
                          fill="var(--paper)"
                          stroke="var(--ink)"
                          strokeWidth="1.05"
                        />

                        {/* Overhanging Nosing Shadow cast BY the higher step (nextTread) onto THIS lower tread */}
                        {nextTread && (
                          <polygon
                            points={`${t.xLeftFront + 3},${t.yFront - nextTread.shadowH} ${t.xRightFront - 2},${t.yFront - nextTread.shadowH} ${t.xRightFront},${t.yFront} ${t.xLeftFront},${t.yFront}`}
                            fill="var(--ink)"
                            fillOpacity="0.16"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* LAYER 2: Alaa 2-Pose Cutout Climbing Up Toward Viewer */}
                <motion.div
                  className="stairwell-model-layer"
                  style={{
                    x: modelX,
                    y: modelY,
                    scale: modelScale,
                  }}
                >
                  <div className="stairwell-cutout-stack">
                    <div className="stairwell-boot-shadow" aria-hidden="true" />
                    <motion.img
                      src="/lookbook/alaa-stairs-a.png"
                      alt="Alaa climbing stairwell"
                      className="stairwell-cutout-img"
                      style={{ opacity: poseAOpacity }}
                      draggable={false}
                    />
                    <motion.img
                      src="/lookbook/alaa-stairs-b.png"
                      alt="Alaa approaching top landing"
                      className="stairwell-cutout-img pose-b"
                      style={{ opacity: poseBOpacity }}
                      draggable={false}
                    />
                  </div>
                </motion.div>

                {/* LAYER 3: High-Angle Left Wrought-Iron Balustrade & Top-Landing Threshold Frame */}
                <svg
                  className="stairwell-svg stairwell-front-svg"
                  viewBox="0 0 900 940"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {/* Dog-Leg Return Handrail & Newel Post at Lower Turn-Landing (x ≈ 238, y ≈ 554..670) */}
                  <g className="foreground-balustrade">
                    {/* Lower-flight return wooden cap & post behind landing turn */}
                    <rect x="166" y="534" width="24" height="12" fill="var(--ink)" />
                    <line x1="178" y1="546" x2="178" y2="660" stroke="var(--ink)" strokeWidth="1.6" opacity="0.55" />
                    <polygon points="166,548 242,554 242,564 166,558" fill="var(--ink)" opacity="0.82" />

                    {/* Corner Newel Post anchored at Lower Landing (Step 01 left edge) */}
                    <rect x="234" y="552" width="14" height="120" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.7" />
                    <rect x="230" y="546" width="22" height="8" fill="var(--ink)" />

                    {/* Foreshortened Vertical Balusters & Scrollwork (284px tall in foreground -> 108px at lower post) */}
                    {[0, 1, 2, 3, 4, 5].map((b) => {
                      const t = b / 5;
                      const bx = 34 + t * 198;
                      const topY = 582 - t * 24;
                      const botY = 868 - t * 196;
                      const span = botY - topY;

                      return (
                        <g key={b}>
                          <line x1={bx} y1={topY} x2={bx} y2={botY} stroke="var(--ink)" strokeWidth={2.4 - t * 0.6} />
                          {b < 5 && (
                            <path
                              d={`M ${bx + 7} ${topY + span * 0.22} C ${bx + 26} ${topY + span * 0.14}, ${bx + 8} ${topY + span * 0.48}, ${bx + 26} ${topY + span * 0.42} C ${bx + 10} ${topY + span * 0.64}, ${bx + 28} ${topY + span * 0.82}, ${bx + 9} ${topY + span * 0.76}`}
                              stroke="var(--ink)"
                              strokeWidth={1.45 - t * 0.35}
                              fill="none"
                            />
                          )}
                        </g>
                      );
                    })}

                    {/* Steep Bottom Shoe-Rail following Step Nosings (24,874 -> 238,672) */}
                    <line x1="24" y1="874" x2="238" y2="672" stroke="var(--ink)" strokeWidth="2.8" />
                    <line x1="24" y1="882" x2="244" y2="678" stroke="var(--ink)" strokeWidth="1.2" opacity="0.6" />

                    {/* Eye-Level Top Wooden Handrail — nearly horizontal from camera height (24,578 -> 244,552) */}
                    <polygon points="24,574 244,550 246,563 24,590" fill="var(--ink)" />
                    <line x1="24" y1="595" x2="242" y2="569" stroke="var(--ink)" strokeWidth="1.4" />
                  </g>

                  {/* Crisp Outer Frame Border Masking Bottom Threshold Cleanly */}
                  <rect x="0" y="920" width="900" height="24" fill="var(--paper)" />
                  <rect x="24" y="20" width="852" height="900" fill="none" stroke="var(--ink)" strokeWidth="2" />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

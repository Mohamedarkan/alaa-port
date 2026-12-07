import React, { useState, useEffect } from 'react';

/**
 * ShumagRollSequence — Unrolling Woven Shumag Cloth Wipe -> Golden Desert Theme
 * Phase 1 ('roll', 0ms -> 1050ms):   Woven Shumag fabric unrolls from left to right with a 3D cylindrical cloth roll & fringe tassels, covering 100% of the screen.
 * Phase 2 ('hold', 1050ms -> 1380ms): Full-screen woven Shumag ripples gently while theme swaps underneath ('desert' or back to 'default').
 * Phase 3 ('lift', 1380ms -> 2100ms): Shumag cloth lifts & billows away in a warm desert breeze to reveal the transformed site.
 */
export default function ShumagRollSequence({ isActive, onComplete, currentTheme, onThemeChange }) {
  const [stage, setStage] = useState('idle');

  useEffect(() => {
    if (!isActive) {
      setStage('idle');
      return;
    }

    const targetTheme = currentTheme === 'desert' ? 'default' : 'desert';
    setStage('roll');

    const holdTimer = setTimeout(() => {
      if (onThemeChange) {
        onThemeChange(targetTheme);
      }
      setStage('hold');
    }, 1020);

    const liftTimer = setTimeout(() => {
      setStage('lift');
    }, 1360);

    const doneTimer = setTimeout(() => {
      setStage('idle');
      if (onComplete) onComplete();
    }, 2120);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
    };
  }, [isActive]);

  if (stage === 'idle') return null;

  return (
    <div className={`shumag-roll-overlay stage-${stage}`} aria-hidden="true">
      {/* Unrolling Woven Shumag Fabric Sheet */}
      <div className="shumag-cloth-curtain">
        {/* Authentic High-DPI Woven Iraqi/Arabian Shumag SVG Pattern */}
        <svg className="shumag-fabric-svg" width="100%" height="100%" preserveAspectRatio="none">
          <defs>
            {/* Traditional Shumag Houndstooth / Fishnet Diamond Lattice Tile */}
            <pattern id="shumagWeaveTile" width="56" height="56" patternUnits="userSpaceOnUse">
              {/* Raw Warm Cotton Base */}
              <rect width="56" height="56" fill="#F4EFE6" />
              {/* Subtle Fine Linen Thread Cross-Grain */}
              <path d="M0 14 H56 M0 28 H56 M0 42 H56 M14 0 V56 M28 0 V56 M42 0 V56" stroke="#E5DDD0" strokeWidth="0.7" />
              {/* Diagonal Woven Shumag Mesh Lines */}
              <path d="M0 0 L56 56 M56 0 L0 56" stroke="#1B1614" strokeWidth="2.2" />
              <path d="M-28 0 L28 56 M28 0 L84 56 M84 0 L28 56 M28 0 L-28 56" stroke="#1B1614" strokeWidth="1.1" opacity="0.55" />
              {/* Traditional Stepped Woven Motif Nodes at Intersections */}
              <polygon points="28,16 40,28 28,40 16,28" fill="none" stroke="#1B1614" strokeWidth="3.2" />
              <rect x="24" y="24" width="8" height="8" fill="#1B1614" />
              <rect x="0" y="0" width="6" height="6" fill="#1B1614" />
              <rect x="50" y="0" width="6" height="6" fill="#1B1614" />
              <rect x="0" y="50" width="6" height="6" fill="#1B1614" />
              <rect x="50" y="50" width="6" height="6" fill="#1B1614" />
            </pattern>

            {/* Traditional Woven Border Ladder Stripe */}
            <pattern id="shumagBorderWeave" width="36" height="44" patternUnits="userSpaceOnUse">
              <rect width="36" height="44" fill="#F4EFE6" />
              <rect x="0" y="4" width="36" height="8" fill="#1B1614" />
              <rect x="0" y="16" width="18" height="12" fill="#1B1614" />
              <rect x="0" y="32" width="36" height="8" fill="#1B1614" />
            </pattern>
          </defs>

          {/* Main Woven Shumag Field */}
          <rect x="0" y="0" width="100%" height="100%" fill="url(#shumagWeaveTile)" />

          {/* Authentic Top & Bottom Woven Shumag Selvedge Borders */}
          <rect x="0" y="28" width="100%" height="44" fill="url(#shumagBorderWeave)" />
          <rect x="0" y="80" width="100%" height="6" fill="#1B1614" />

          <rect x="0" y="calc(100% - 72px)" width="100%" height="44" fill="url(#shumagBorderWeave)" />
          <rect x="0" y="calc(100% - 86px)" width="100%" height="6" fill="#1B1614" />
        </svg>

        {/* Soft Fabric Fold Shading Overlay (gives tactile cloth wave depth) */}
        <div className="shumag-cloth-folds" />

        {/* Leading 3D Cylindrical Unrolling Cloth Roll + Swaying Knotted Fringe Tassels */}
        <div className="shumag-leading-cylinder">
          <div className="shumag-tassel-fringe" />
        </div>
      </div>
    </div>
  );
}

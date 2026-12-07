import React, { useState, useEffect } from 'react';

/**
 * DallahPourSequence — Realistic Fluid Arabic Coffee Pour -> Starry Night Theme
 * Phase 1 (0ms):    Dallah glides to center stage
 * Phase 2 (520ms):  Tilts +36deg; parabolic liquid Qahwa stream arcs from beak with ripples, droplets & steam
 * Phase 3 (1050ms): Sloshing dual-wave coffee tide rises from bottom to top of viewport
 * Phase 4 (2150ms): Swaps theme ('night' or back to 'default') & dissolves into the night sky
 */
export default function DallahPourSequence({ isActive, onComplete, currentTheme, onThemeChange }) {
  const [stage, setStage] = useState('idle');

  useEffect(() => {
    if (!isActive) {
      setStage('idle');
      return;
    }

    const targetTheme = currentTheme === 'night' ? 'default' : 'night';
    setStage('breakout');

    const pourTimer = setTimeout(() => {
      setStage('pour');
    }, 520);

    const fillTimer = setTimeout(() => {
      setStage('fill');
    }, 1020);

    const revealTimer = setTimeout(() => {
      if (onThemeChange) {
        onThemeChange(targetTheme);
      }
      setStage('reveal');
    }, 2150);

    const completeTimer = setTimeout(() => {
      setStage('idle');
      if (onComplete) onComplete();
    }, 2850);

    return () => {
      clearTimeout(pourTimer);
      clearTimeout(fillTimer);
      clearTimeout(revealTimer);
      clearTimeout(completeTimer);
    };
  }, [isActive]);

  if (stage === 'idle') return null;

  return (
    <div className={`dallah-cinematic-overlay stage-${stage}`} aria-hidden="true">
      {/* Soft vignette backdrop during pour */}
      <div className="dallah-stage-backdrop" />

      {/* Phase 2 & 3: Realistic Parabolic Liquid Coffee Arc + Steam + Droplets */}
      <div className="dallah-fluid-stream-anchor">
        <svg
          className="dallah-fluid-svg"
          viewBox="0 0 260 900"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Rich translucent roasted Qahwa / espresso gradient */}
            <linearGradient id="qahwaStreamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#140A04" stopOpacity="0.92" />
              <stop offset="28%" stopColor="#4A250D" stopOpacity="0.98" />
              <stop offset="56%" stopColor="#B87A35" stopOpacity="0.95" />
              <stop offset="82%" stopColor="#3B1C09" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#120803" stopOpacity="0.9" />
            </linearGradient>

            {/* Golden cardamom specular ribbon inside the liquid stream */}
            <linearGradient id="qahwaHighlightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE6B3" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#D69546" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#7A4318" stopOpacity="0.25" />
            </linearGradient>

            {/* Organic liquid turbulence filter for real pouring motion */}
            <filter id="liquidRippleFilter" x="-25%" y="-5%" width="150%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.025 0.08"
                numOctaves="2"
                seed="7"
                result="noise"
              >
                <animate
                  attributeName="baseFrequency"
                  values="0.025 0.08; 0.032 0.12; 0.025 0.08"
                  dur="0.55s"
                  repeatCount="indefinite"
                />
              </feTurbulence>
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="6"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>

          {/* Aromatic Curling Steam Wisps rising from the hot stream */}
          <g className="qahwa-steam-group">
            <path
              className="steam-wisp wisp-1"
              d="M 22 24 C 42 -10, 8 -42, 30 -78"
              fill="none"
              stroke="rgba(255, 243, 224, 0.36)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              className="steam-wisp wisp-2"
              d="M 42 95 C 66 55, 28 20, 54 -25"
              fill="none"
              stroke="rgba(255, 243, 224, 0.24)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Main Parabolic Tapered Pour Stream with Real Liquid Ripples */}
          <g filter="url(#liquidRippleFilter)" className="qahwa-main-arc">
            {/* Outer rich coffee body arcing forward from the curved beak then falling under gravity */}
            <path
              d="M 8 2 C 42 26, 58 120, 56 290 C 54 510, 49 710, 47 900 L 63 900 C 66 710, 72 510, 72 285 C 72 112, 48 16, 16 0 Z"
              fill="url(#qahwaStreamGrad)"
            />
            {/* Inner specular golden-amber core */}
            <path
              d="M 12 3 C 44 24, 62 118, 61 288 C 60 510, 55 710, 53 900 L 57 900 C 59 710, 65 510, 66 286 C 66 115, 46 20, 14 1 Z"
              fill="url(#qahwaHighlightGrad)"
            />
          </g>

          {/* Glistening Cascading Coffee Droplets */}
          <g className="qahwa-droplets">
            <ellipse className="q-drop d1" cx="44" cy="180" rx="2.6" ry="6.5" fill="#C98A3E" />
            <ellipse className="q-drop d2" cx="75" cy="260" rx="2.2" ry="5.5" fill="#8C501B" />
            <ellipse className="q-drop d3" cx="46" cy="410" rx="2.8" ry="7" fill="#D69849" />
            <ellipse className="q-drop d4" cx="70" cy="540" rx="2" ry="5.2" fill="#9E5E24" />
          </g>
        </svg>
      </div>

      {/* Phase 3 & 4: Rising Sloshing Liquid Coffee Wave Surface -> Midnight Velvet */}
      <div className="dallah-rising-tide">
        {/* Dual Animated Bezier Wave Crest */}
        <div className="dallah-wave-crest-wrap">
          <svg
            className="dallah-wave-svg back-crema-wave"
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
          >
            <path
              d="M0,48 C240,88 480,8 720,48 C960,88 1200,8 1440,48 L1440,90 L0,90 Z"
              fill="#7C481E"
              opacity="0.78"
            />
          </svg>
          <svg
            className="dallah-wave-svg front-espresso-wave"
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
          >
            <path
              d="M0,52 C280,12 520,86 780,44 C1040,4 1260,80 1440,46 L1440,90 L0,90 Z"
              fill="#170C07"
            />
            <path
              d="M0,52 C280,12 520,86 780,44 C1040,4 1260,80 1440,46"
              fill="none"
              stroke="#D8A25E"
              strokeWidth="3"
              opacity="0.75"
            />
          </svg>
        </div>

        {/* Deep Espresso-to-Starry-Midnight Liquid Body */}
        <div className="dallah-liquid-body" />
      </div>

      {/* Phase 1 & 2: Ornate Golden Dallah */}
      <div className="dallah-hero-clone">
        <img
          src="/archive/02-dallah.png"
          alt="Golden Dallah pouring Arabic coffee"
          className="dallah-hero-img"
        />
      </div>
    </div>
  );
}

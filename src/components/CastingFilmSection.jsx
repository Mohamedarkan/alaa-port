import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function CastingFilmSection({ profile }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const frameScale = useTransform(scrollYProgress, [0.05, 0.45, 0.85], [0.92, 1, 0.96]);
  const frameY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  return (
    <section ref={sectionRef} className="arch-chapter casting-chapter" id="motion-study">
      <div className="plumb-connector" aria-hidden="true">
        <div className="plumb-line" />
        <span className="plumb-crosshair">⌖</span>
      </div>

      <div className="chapter-meta-bar">
        <div className="meta-left">
          <span className="meta-index">01 / MOTION</span>
        </div>
        <div className="meta-right">
          <span className="meta-arabic" lang="ar">حَرَكَة</span>
        </div>
      </div>

      <div className="casting-stage-grid">
        {/* Left Simple Human Info */}
        <div className="casting-marginalia left-notes">
          <div className="marginalia-block">
            <span className="marg-label">BASED IN</span>
            <span className="marg-val">{profile.location}</span>
          </div>
          <div className="marginalia-block">
            <span className="marg-label">HEIGHT</span>
            <span className="marg-val">{profile.height}</span>
          </div>
        </div>

        {/* Center 9:16 Film Frame */}
        <motion.div
          className="casting-monolith-wrap"
          style={{ scale: frameScale, y: frameY }}
        >
          <div
            className="casting-monolith-frame"
            onClick={togglePlay}
            role="button"
            tabIndex={0}
            aria-label="Toggle video playback"
          >
            <span className="reg-mark tl">+</span>
            <span className="reg-mark tr">+</span>
            <span className="reg-mark bl">+</span>
            <span className="reg-mark br">+</span>

            <div className="casting-video-viewport">
              <video
                ref={videoRef}
                className="casting-video-el"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source src="/lookbook/casting-walkup.webm" type="video/webm" />
                <source src="/lookbook/casting-walkup.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="film-hud-bottom">
              <span>ALAA</span>
              <span className="film-play-toggle">{isPaused ? 'PLAY ▶' : 'PAUSE ❚❚'}</span>
            </div>
          </div>
        </motion.div>

        {/* Right Simple Human Info */}
        <div className="casting-marginalia right-notes">
          <div className="marginalia-block align-end">
            <span className="marg-label">EYES</span>
            <span className="marg-val">{profile.eyes}</span>
          </div>
          <div className="marginalia-block align-end">
            <span className="marg-label">HAIR</span>
            <span className="marg-val">{profile.hair}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

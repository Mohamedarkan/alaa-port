import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function EditorialDossierSection({ profile }) {
  const [reticle, setReticle] = useState({ x: 50, y: 42, active: false });

  const handleReticleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(14, Math.min(86, ((e.clientY - rect.top) / rect.height) * 100));
    setReticle({ x: xPct, y: yPct, active: true });
  };

  const handleReticleLeave = () => {
    setReticle({ x: 50, y: 42, active: false });
  };

  return (
    <section className="arch-chapter dossier-chapter" id="dossier-booking">
      <div className="chapter-meta-bar">
        <div className="meta-left">
          <span className="meta-index">05 / PROFILE</span>
        </div>
        <div className="meta-right">
          <span className="meta-arabic" lang="ar">المِلَفّ الشَّخْصِي</span>
        </div>
      </div>

      <div className="dossier-studies-grid">
        {/* LEFT: FULL LENGTH MIRROR + COMPLETE MODEL STATS */}
        <div className="dossier-mirror-card">
          <div className="study-card-header">
            <span>FULL LENGTH</span>
            <span>{profile.location}</span>
          </div>

          <div className="mirror-portal-stage">
            <img
              src="/lookbook/mirror-study.jpg"
              alt="Alaa full-length mirror portrait"
              className="mirror-study-img"
              draggable={false}
            />
            <svg className="mirror-blueprint-svg" viewBox="0 0 440 620" preserveAspectRatio="none" aria-hidden="true">
              <rect x="14" y="14" width="412" height="592" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.55" />
            </svg>
          </div>

          <div className="comp-spec-table">
            {profile.specs.map((item) => (
              <div key={item.label} className="comp-spec-cell">
                <span className="marg-label">{item.label}</span>
                <span className="marg-val">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: CLOSE PORTRAIT + INTERESTS + DIRECT CONTACT */}
        <div className="dossier-macro-card">
          <div className="study-card-header">
            <span>CLOSE PORTRAIT</span>
            <span>ALAA</span>
          </div>

          <div
            className="macro-viewfinder-stage"
            onMouseMove={handleReticleMove}
            onMouseLeave={handleReticleLeave}
          >
            <motion.img
              src="/lookbook/macro-gaze.jpg"
              alt="Alaa close-up portrait"
              className="macro-study-img"
              animate={{
                scale: reticle.active ? 1.04 : 1.0,
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              draggable={false}
            />

            <svg className="viewfinder-hud-svg" viewBox="0 0 600 420" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 24 54 L 24 24 L 54 24" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
              <path d="M 546 24 L 576 24 L 576 54" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
              <path d="M 24 366 L 24 396 L 54 396" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
              <path d="M 546 396 L 576 396 L 576 366" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
            </svg>

            <div
              className={`optical-focus-reticle ${reticle.active ? 'engaged' : ''}`}
              style={{
                left: `${reticle.x}%`,
                top: `${reticle.y}%`,
              }}
              aria-hidden="true"
            >
              <span className="reticle-corner tl" />
              <span className="reticle-corner tr" />
              <span className="reticle-corner bl" />
              <span className="reticle-corner br" />
              <span className="reticle-cross">+</span>
            </div>
          </div>

          <div className="booking-representation-box">
            <div className="booking-header-row">
              <div>
                <span className="marg-label">COMMERCIAL ADS · BRAND CAMPAIGNS · LOOKBOOKS</span>
                <h3 className="booking-title">BOOK ALAA</h3>
              </div>
              <span className="booking-arabic-seal" lang="ar">تَوَاصُل</span>
            </div>

            <p className="first-person-voice">
              &ldquo;180 cm, lean athletic build, experienced on commercial sets. Shooting a campaign or ad? Reach out directly.&rdquo;
            </p>

            <div className="booking-cta-grid three-cols">
              <a
                href={profile.phoneHref}
                className="booking-cta-btn primary-cta"
              >
                <span className="cta-platform">PHONE</span>
                <span className="cta-handle">{profile.phoneDisplay}</span>
              </a>

              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="booking-cta-btn secondary-cta"
              >
                <span className="cta-platform">INSTAGRAM</span>
                <span className="cta-handle">{profile.instagramHandle} ↗</span>
              </a>

              <a
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="booking-cta-btn secondary-cta"
              >
                <span className="cta-platform">TELEGRAM</span>
                <span className="cta-handle">{profile.telegramHandle} ↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

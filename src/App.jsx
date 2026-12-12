import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import DallahPourSequence from './components/DallahPourSequence';
import ShumagRollSequence from './components/ShumagRollSequence';
import VinylPlayerDeck from './components/VinylPlayerDeck';
import SwordScratchEffect from './components/SwordScratchEffect';
import CastingFilmSection from './components/CastingFilmSection';
import StaircaseAscentSection from './components/StaircaseAscentSection';
import ElevatorRevealSection from './components/ElevatorRevealSection';
import SolarMeridianSection from './components/SolarMeridianSection';
import EditorialDossierSection from './components/EditorialDossierSection';

export const MODEL_PROFILE = {
  name: 'ALAA',
  role: 'COMMERCIAL & ADS',
  location: 'DIYALA, BAQUBAH',
  hometown: 'BAQUBAH',
  province: 'DIYALA, IRAQ',
  height: '180 CM',
  physique: 'LEAN ATHLETIC',
  eyes: 'HAZEL — GREEN',
  skinTone: 'OLIVE',
  hair: 'DARK CURLS',
  interests: ['FASHION', 'MUSIC & SOUND', 'FITNESS', 'HERITAGE'],
  interestsLine: 'FASHION · MUSIC · TRAINING · HERITAGE',
  phoneDisplay: '0774 127 2145',
  phoneHref: 'tel:+9647741272145',
  instagramHandle: '@iqe.8',
  instagramUrl: 'https://www.instagram.com/iqe.8',
  telegramHandle: '@alaawtf',
  telegramUrl: 'https://t.me/alaawtf',
  specs: [
    { label: 'ORIGIN', value: 'DIYALA, BAQUBAH' },
    { label: 'WORK', value: 'COMMERCIAL · ADS' },
    { label: 'HEIGHT', value: '180 CM' },
    { label: 'PHYSIQUE', value: 'LEAN ATHLETIC' },
    { label: 'EYES', value: 'HAZEL — GREEN' },
    { label: 'SKIN & HAIR', value: 'OLIVE · CURLS' },
  ],
};

export const ARCHIVE_SEPARATORS = [
  {
    id: 'sep-1',
    numAr: '٠١',
    numEn: '01',
    coord: '33°53′N / 35°30′E',
    glyph: '•',
    ruleHeight: 110,
    sub: 'SPECIMEN 01'
  },
  {
    id: 'sep-2',
    numAr: '٠٢',
    numEn: '02',
    coord: 'BEIRUT // 33⅓ RPM',
    glyph: '⌖',
    ruleHeight: 135,
    sub: 'SPECIMEN 02'
  },
  {
    id: 'sep-3',
    numAr: '٠٣',
    numEn: '03',
    coord: 'AXIS // PHL-III',
    glyph: '◇',
    ruleHeight: 95,
    sub: 'SPECIMEN 03'
  },
  {
    id: 'sep-4',
    numAr: '٠٤',
    numEn: '04',
    coord: 'DAMASCUS // 1924',
    glyph: '⊙',
    ruleHeight: 125,
    sub: 'SPECIMEN 04'
  },
  {
    id: 'sep-5',
    numAr: '٠٥',
    numEn: '05',
    coord: 'EXL // 33°N',
    glyph: '+',
    ruleHeight: 145,
    sub: 'SPECIMEN 05'
  },
  {
    id: 'sep-6',
    numAr: '٠٦',
    numEn: '06',
    coord: 'ALEPPO // SEMA',
    glyph: '⌖',
    ruleHeight: 105,
    sub: 'SPECIMEN 06'
  }
];

export const ARTIFACT_EDITORIAL_TRANSFORMS = {
  1: {
    cssTransform: 'rotate(145deg) scaleX(-1) translateY(-12px) scale(1.15)',
    rotate: '145deg',
    translateY: '-12px',
    scale: 1.15
  }, // Sword flipped blade-downward dragging the divider line
  2: { rotate: '2deg', translateY: '0px', scale: 1.20 },    // Dallah (compensated for 20.6% transparent padding)
  3: { rotate: '-1deg', translateY: '0px', scale: 1.00 },   // Statue (fills 96.6% canvas)
  4: { rotate: '4deg', translateY: '0px', scale: 1.00 },    // Rose (fills 97.9% canvas)
  5: { rotate: '-2deg', translateY: '0px', scale: 0.98 },   // Keffiyeh / Shmag (fills 100% canvas)
  6: { rotate: '0deg', translateY: '0px', scale: 1.18 }     // Disk (compensated for 17.8% transparent padding)
};

export const ARCHIVE_ARTIFACTS = [
  {
    id: 1,
    number: '01',
    accession: 'ARC.01 / EXL',
    titleEn: 'THE SWORD',
    titleAr: 'السَّيْف',
    dyadEn: 'ENDURANCE',
    svgPath: '/archive/01-sword.png',
    plate: 'PLATE 01'
  },
  {
    id: 2,
    number: '02',
    accession: 'ARC.02 / DAL',
    titleEn: 'THE DALLAH',
    titleAr: 'الدَّلَّة',
    dyadEn: 'HOSPITALITY',
    svgPath: '/archive/02-dallah.png',
    plate: 'PLATE 02'
  },
  {
    id: 3,
    number: '03',
    accession: 'ARC.03 / PHL',
    titleEn: 'THE STATUE',
    titleAr: 'التِّمْثَال',
    dyadEn: 'PHILOSOPHY',
    svgPath: '/archive/03-statue.png',
    plate: 'PLATE 03'
  },
  {
    id: 4,
    number: '04',
    accession: 'ARC.04 / LIT',
    titleEn: 'THE ROSE',
    titleAr: 'الوَرْدَة',
    dyadEn: 'LONGING',
    svgPath: '/archive/04-rose.png',
    plate: 'PLATE 04'
  },
  {
    id: 5,
    number: '05',
    accession: 'ARC.05 / KEF',
    titleEn: 'THE KEFFIYEH',
    titleAr: 'الكُوفِيَّة',
    dyadEn: 'RESILIENCE',
    svgPath: '/archive/05-keffiyeh.png',
    plate: 'PLATE 05'
  },
  {
    id: 6,
    number: '06',
    accession: 'ARC.06 / DSK',
    titleEn: 'THE DISK',
    titleAr: 'الأُسْطُوَانَة',
    dyadEn: 'MELODY',
    svgPath: '/archive/disk.png',
    plate: 'PLATE 06'
  }
];

export default function App() {
  const [phase, setPhase] = useState('void');
  const [isHoverWinking, setIsHoverWinking] = useState(false);
  const [isDallahPouring, setIsDallahPouring] = useState(false);
  const [isShumagRolling, setIsShumagRolling] = useState(false);
  const [isDiskPlaying, setIsDiskPlaying] = useState(false);
  const [theme, setTheme] = useState('default'); // 'default' | 'night' | 'desert'
  const navbarRef = useRef(null);
  const vinylDeckRef = useRef(null);

  // Synchronize unified theme to root and body attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    document.body.classList.remove('monochrome-theme', 'dallah-pour');
  }, [theme]);

  useEffect(() => {
    const revealTimer = setTimeout(() => setPhase('reveal'), 800);
    const winkTimer = setTimeout(() => setPhase('wink'), 2600);
    const navTimer = setTimeout(() => setPhase('navbar'), 4000);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(winkTimer);
      clearTimeout(navTimer);
    };
  }, []);

  const triggerWink = () => {
    if (phase === 'navbar' && !isHoverWinking) {
      setIsHoverWinking(true);
      setTimeout(() => setIsHoverWinking(false), 550);
    }
  };

  const isWinking = phase === 'wink' || isHoverWinking;

  return (
    <div className="portfolio-wrapper" data-theme={theme}>
      {/* REAL PHOTOGRAPHY ATMOSPHERE BACKDROP (Starry Night Sky / Golden Desert Dunes) */}
      <div className="theme-atmosphere-backdrop" aria-hidden="true" />

      {/* CONTINUOUS LOGO / AVATAR LAYER */}
      <motion.div
        className="avatar-container"
        initial={{
          top: '50%',
          left: '50%',
          x: '-50%',
          y: '-50%',
          scale: 0.9,
          opacity: 0,
        }}
        animate={{
          top: phase === 'navbar' ? '42.5px' : '50%',
          left: phase === 'navbar' ? 'var(--nav-avatar-left, calc(2.5rem + 27.5px))' : '50%',
          x: '-50%',
          y: '-50%',
          scale: phase === 'void' ? 0.9 : phase === 'navbar' ? 0.115 : 1,
          opacity: phase === 'void' ? 0 : 1,
        }}
        transition={{
          duration: phase === 'navbar' ? 1.4 : 0.8,
          ease: [0.77, 0, 0.175, 1],
        }}
        onClick={triggerWink}
        onMouseEnter={triggerWink}
        style={{
          cursor: phase === 'navbar' ? 'pointer' : 'default',
          pointerEvents: phase === 'navbar' ? 'auto' : 'none',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <svg
            viewBox="0 0 1536 2091"
            className="avatar-svg"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              overflow: 'visible',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            {/* Base silhouette: hair, face contour, beard, left eyebrow */}
            <image
              href="/avatar-base.png"
              width="1536"
              height="2730"
              preserveAspectRatio="none"
              transform="translate(0, -190)"
            />

            {/* Right eyebrow: animating naturally via vector motion */}
            <motion.g
              initial={{ y: 0, scaleY: 1, rotate: 0 }}
              animate={{
                y: isWinking ? [0, 24, -4, 0] : 0,
                scaleY: isWinking ? [1, 0.18, 1.08, 1] : 1,
                rotate: isWinking ? [0, -3, 0.5, 0] : 0,
              }}
              transition={{
                duration: 0.52,
                ease: [0.4, 0, 0.2, 1],
                times: [0, 0.45, 0.75, 1],
              }}
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center center',
              }}
            >
              <image
                href="/avatar-eyebrow.png"
                x="829"
                y="919"
                width="333"
                height="110"
                preserveAspectRatio="none"
              />
            </motion.g>
          </svg>
        </div>
      </motion.div>

      {/* EDITORIAL ARCHIVE CONTENT */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'navbar' ? 1 : 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="content-container"
      >
        {/* Minimal Archival Navigation Bar */}
        <header className="navbar-header" ref={navbarRef}>
          <div className="avatar-placeholder" onClick={triggerWink} style={{ cursor: 'pointer' }} title="Codex Emblem" />
          
          {/* Continuous Seamless Infinite Moving Ribbon */}
          <div className="strip-viewport">
            <div className="strip-motion-track">
              {[0, 1].map((setIndex) => (
                <div key={'strip-set-' + setIndex} className="strip-specimen-group">
                  {ARCHIVE_ARTIFACTS.map((artifact, itemIndex) => {
                    const transform = ARTIFACT_EDITORIAL_TRANSFORMS[artifact.id] || { rotate: '0deg', translateY: '0px', scale: 1 };
                    
                    const isSword = artifact.id === 1;
                    const isDallah = artifact.id === 2;
                    const isRose = artifact.id === 4;
                    const isShmag = artifact.id === 5;
                    const isDisk = artifact.id === 6;
                    
                    const isInteractive = isShmag || isDallah || isDisk;

                    const handleInteraction = (e) => {
                      e.stopPropagation();
                      if (isSword) return;
                      if (isShmag) {
                        if (!isShumagRolling && !isDallahPouring) {
                          setIsShumagRolling(true);
                        }
                      } else if (isDallah) {
                        if (!isDallahPouring && !isShumagRolling) {
                          setIsDallahPouring(true);
                        }
                      } else if (isDisk) {
                        vinylDeckRef.current?.toggleFromDisk?.();
                      }
                    };

                    const handleKeyDown = (e) => {
                      if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        handleInteraction(e);
                      }
                    };

                    return (
                      <React.Fragment key={'specimen-' + setIndex + '-' + artifact.id}>
                        {/* THE SPECIMEN PLATE */}
                        <div
                          className={`specimen-plate-container ${isShmag ? 'interest-shmag' : ''} ${isDallah ? 'interest-dallah' : ''} ${isSword ? 'sword-artifact' : ''} ${isRose ? 'artifact-rose' : ''} ${isDisk ? `artifact-disk interest-disk ${isDiskPlaying ? 'is-playing' : ''}` : ''}`}
                          onClick={handleInteraction}
                          onKeyDown={handleKeyDown}
                          role={isInteractive ? 'button' : undefined}
                          tabIndex={isInteractive ? 0 : undefined}
                          aria-label={isShmag ? 'Roll Shumag Desert Theme' : isDallah ? 'Pour Dallah Night Theme' : isDisk ? 'Play Radiohead — Let Down' : artifact.titleEn}
                          title={isDisk ? 'Radiohead — Let Down' : undefined}
                          style={{
                            transform: transform.cssTransform || `translateY(${transform.translateY}) rotate(${transform.rotate}) scale(${transform.scale})`,
                            zIndex: transform.zIndex || 1,
                            cursor: isSword ? 'default' : isInteractive ? 'pointer' : 'default',
                            pointerEvents: isSword ? 'none' : isInteractive ? 'auto' : 'none',
                          }}
                        >
                          {/* Specimen Artwork Frame */}
                          <div className="specimen-art-frame">
                            <img src={artifact.svgPath} alt={artifact.titleEn} className="specimen-graphic-svg pop-out-shader" />
                          </div>
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Friction Contact & Spark Trail Layer strictly contained inside navbar */}
          <SwordScratchEffect navbarRef={navbarRef} />
        </header>

        <main className="main-content">
          {/* CENTERED HERO SECTION - CLEAN, BOLD & CLIENT-READY */}
          <section className="hero-section" id="hero">
            <div className="hero-availability-pill">
              <span className="availability-dot" aria-hidden="true" />
              <span>AVAILABLE FOR BOOKINGS · DIYALA, BAQUBAH</span>
            </div>
            <h1 className="hero-title">ALAA</h1>
            <p className="hero-client-sub">
              COMMERCIAL &amp; BRAND ADS · EDITORIAL MODEL · 180 CM
            </p>
            <div className="hero-cta-row">
              <a href="#dossier-booking" className="hero-cta-btn primary">
                BOOK FOR A SHOOT
              </a>
              <a href={MODEL_PROFILE.phoneHref} className="hero-cta-btn secondary">
                CALL · {MODEL_PROFILE.phoneDisplay}
              </a>
            </div>
          </section>

          {/* 01: MOTION */}
          <CastingFilmSection profile={MODEL_PROFILE} />

          {/* 02: STAIRWELL */}
          <StaircaseAscentSection profile={MODEL_PROFILE} />

          {/* 03: ARRIVAL */}
          <ElevatorRevealSection profile={MODEL_PROFILE} />

          {/* 04: DUSK */}
          <SolarMeridianSection profile={MODEL_PROFILE} />

          {/* 05: PROFILE & CONTACT */}
          <EditorialDossierSection profile={MODEL_PROFILE} />
        </main>

        {/* Minimal Clean Footer */}
        <footer className="clean-minimal-footer">
          <div className="footer-line">
            <span>ALAA · DIYALA, BAQUBAH</span>
            <div className="footer-inline-links">
              <a href={MODEL_PROFILE.phoneHref}>{MODEL_PROFILE.phoneDisplay}</a>
              <span>/</span>
              <a href={MODEL_PROFILE.instagramUrl} target="_blank" rel="noopener noreferrer">
                IG {MODEL_PROFILE.instagramHandle}
              </a>
              <span>/</span>
              <a href={MODEL_PROFILE.telegramUrl} target="_blank" rel="noopener noreferrer">
                TG {MODEL_PROFILE.telegramHandle}
              </a>
            </div>
            <span>MMXXVI</span>
          </div>
        </footer>
      </motion.div>

      {/* FLUID DALLAH COFFEE POUR -> STARRY NIGHT THEME */}
      <DallahPourSequence
        isActive={isDallahPouring}
        onComplete={() => setIsDallahPouring(false)}
        currentTheme={theme}
        onThemeChange={(newTheme) => setTheme(newTheme)}
      />

      {/* UNROLLING WOVEN SHUMAG CLOTH WIPE -> GOLDEN DESERT THEME */}
      <ShumagRollSequence
        isActive={isShumagRolling}
        onComplete={() => setIsShumagRolling(false)}
        currentTheme={theme}
        onThemeChange={(newTheme) => setTheme(newTheme)}
      />

      {/* VINYL TURNTABLE MINI-DECK -> RADIOHEAD: LET DOWN (REMASTERED) */}
      <VinylPlayerDeck
        ref={vinylDeckRef}
        onPlayingChange={(playing) => setIsDiskPlaying(playing)}
      />
    </div>
  );
}

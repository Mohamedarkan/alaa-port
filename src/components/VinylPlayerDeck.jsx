import React, { useEffect, useRef, useState, useCallback, useImperativeHandle, forwardRef } from 'react';

const YOUTUBE_VIDEO_ID = 'ZVgHPSyEIqk'; // Radiohead — Let Down (Remastered)
const YOUTUBE_WATCH_URL = 'https://youtu.be/ZVgHPSyEIqk';

const VinylPlayerDeck = forwardRef(function VinylPlayerDeck({ onPlayingChange }, ref) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [embedBlocked, setEmbedBlocked] = useState(false);

  const playerHostRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const isReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const isPlayingRef = useRef(false);
  const onPlayingChangeRef = useRef(onPlayingChange);

  useEffect(() => {
    onPlayingChangeRef.current = onPlayingChange;
  }, [onPlayingChange]);

  const syncPlaying = useCallback((playing) => {
    isPlayingRef.current = playing;
    setIsPlaying(playing);
    onPlayingChangeRef.current?.(playing);
  }, []);

  // Pre-warm YouTube IFrame API so clicking the navbar Disk fires playVideo() synchronously in user gesture
  useEffect(() => {
    let destroyed = false;

    const mountPlayer = () => {
      if (destroyed || ytPlayerRef.current || !playerHostRef.current || !window.YT?.Player) return;

      ytPlayerRef.current = new window.YT.Player(playerHostRef.current, {
        width: '200',
        height: '200',
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (destroyed) return;
            isReadyRef.current = true;
            const iframe = event.target.getIframe?.();
            if (iframe) {
              iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
              iframe.setAttribute('allow', 'autoplay; encrypted-media');
              iframe.setAttribute('title', 'Radiohead — Let Down');
            }
            event.target.setVolume?.(85);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              event.target.unMute?.();
              event.target.playVideo?.();
            }
          },
          onStateChange: (event) => {
            if (destroyed) return;
            const YTState = window.YT?.PlayerState;
            if (!YTState) return;

            if (event.data === YTState.PLAYING) {
              setEmbedBlocked(false);
              setIsBuffering(false);
              syncPlaying(true);
            } else if (event.data === YTState.BUFFERING) {
              setIsBuffering(true);
            } else if (event.data === YTState.PAUSED) {
              setIsBuffering(false);
              syncPlaying(false);
            } else if (event.data === YTState.ENDED) {
              // Loop track smoothly when finished
              event.target.seekTo?.(0, true);
              event.target.playVideo?.();
            }
          },
          onError: () => {
            if (destroyed) return;
            setIsBuffering(false);
            syncPlaying(false);
            setEmbedBlocked(true);
          },
        },
      });
    };

    if (window.YT?.Player) {
      mountPlayer();
    } else {
      const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback();
        mountPlayer();
      };
    }

    return () => {
      destroyed = true;
      if (ytPlayerRef.current?.destroy) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore cleanup noise
        }
        ytPlayerRef.current = null;
      }
    };
  }, [syncPlaying]);

  // Poll playback progress while spinning
  useEffect(() => {
    if (!isPlaying) return undefined;
    const id = setInterval(() => {
      const p = ytPlayerRef.current;
      if (p?.getCurrentTime && p?.getDuration) {
        const dur = p.getDuration();
        if (dur > 0) {
          setProgress(Math.min(100, (p.getCurrentTime() / dur) * 100));
        }
      }
    }, 500);
    return () => clearInterval(id);
  }, [isPlaying]);

  const triggerPlay = () => {
    setIsOpen(true);
    const p = ytPlayerRef.current;
    if (isReadyRef.current && p?.playVideo) {
      setIsBuffering(true);
      p.unMute?.();
      p.setVolume?.(85);
      p.playVideo();
    } else {
      setIsBuffering(true);
      pendingPlayRef.current = true;
    }
  };

  const triggerPause = () => {
    pendingPlayRef.current = false;
    setIsBuffering(false);
    ytPlayerRef.current?.pauseVideo?.();
    syncPlaying(false);
  };

  const handleToggleFromNavbar = () => {
    if (!isOpen) {
      triggerPlay();
    } else if (isPlayingRef.current) {
      triggerPause();
    } else {
      triggerPlay();
    }
  };

  const handleCloseDeck = () => {
    triggerPause();
    setIsOpen(false);
  };

  const handleSeek = (e) => {
    const p = ytPlayerRef.current;
    if (!isReadyRef.current || !p?.getDuration || !p?.seekTo) return;
    const dur = p.getDuration();
    if (!dur) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    p.seekTo(ratio * dur, true);
    setProgress(ratio * 100);
  };

  useImperativeHandle(ref, () => ({
    toggleFromDisk: handleToggleFromNavbar,
  }));

  return (
    <>
      {/* 200x200 acoustic chamber satisfies YouTube IFrame API viewport requirement while staying optically invisible */}
      <div className="vinyl-yt-acoustic-chamber" aria-hidden="true">
        <div ref={playerHostRef} />
      </div>

      <aside
        className={`vinyl-player-deck ${isOpen ? 'is-open' : ''}`}
        aria-label="Vinyl Music Player"
        aria-hidden={!isOpen}
      >
        {/* Spinning Vinyl Platter + Pivoting SVG Tonearm */}
        <div className="vinyl-platter-box" onClick={isPlaying ? triggerPause : triggerPlay} title="Play / Pause">
          <img
            src="/archive/disk.png"
            alt="Vinyl record"
            className={`vinyl-deck-disc ${isPlaying ? 'is-spinning' : ''}`}
            draggable={false}
          />
          <svg
            className={`vinyl-tonearm-svg ${isPlaying ? 'engaged' : ''}`}
            viewBox="0 0 44 64"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="34" cy="10" r="5.5" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
            <circle cx="34" cy="10" r="2" fill="var(--ink)" />
            <path d="M34 10 L24 44 L16 52" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
            <rect x="12" y="50" width="7" height="4.5" transform="rotate(-32 12 50)" fill="var(--ink)" />
          </svg>
        </div>

        {/* Track Metadata & Groove Progress */}
        <div className="vinyl-track-meta">
          <div className="vinyl-status-row">
            <span className="vinyl-status-kicker">
              {embedBlocked ? 'YOUTUBE LINK' : isBuffering ? 'CUEING...' : isPlaying ? 'NOW SPINNING' : 'PAUSED'}
            </span>
            {isPlaying && (
              <span className="vinyl-eq-bars" aria-hidden="true">
                <i /><i /><i />
              </span>
            )}
          </div>

          <div className="vinyl-song-title">LET DOWN</div>
          <div className="vinyl-song-artist">RADIOHEAD</div>

          {embedBlocked ? (
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="vinyl-yt-fallback-link"
            >
              OPEN TRACK ↗
            </a>
          ) : (
            <div className="vinyl-groove-bar" onClick={handleSeek} role="presentation">
              <div className="vinyl-groove-fill" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>

        {/* Tactile Editorial Controls */}
        <div className="vinyl-deck-actions">
          <button
            type="button"
            className="vinyl-ctrl-btn"
            onClick={isPlaying ? triggerPause : triggerPlay}
            aria-label={isPlaying ? 'Pause Let Down' : 'Play Let Down'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>
          <button
            type="button"
            className="vinyl-ctrl-btn close-btn"
            onClick={handleCloseDeck}
            aria-label="Close music player"
            title="Close"
          >
            ✕
          </button>
        </div>
      </aside>
    </>
  );
});

export default VinylPlayerDeck;

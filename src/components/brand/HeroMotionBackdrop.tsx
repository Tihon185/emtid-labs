import React, { useEffect, useRef, useState } from 'react';
import { StudioMotionField } from './StudioMotionField';

const MOTION_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4';

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean;
  };
};

export const HeroMotionBackdrop: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true;

    if (motionPreference.matches || saveData) {
      setVideoFailed(true);
      return;
    }

    let isVisible = false;
    let disposed = false;
    let fallbackTimer: number | null = null;

    const clearFallbackTimer = () => {
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
    };

    const playIfReady = async () => {
      if (disposed || !isVisible || document.hidden || motionPreference.matches) return;
      if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) return;

      try {
        await video.play();
        if (!disposed) {
          clearFallbackTimer();
          setVideoFailed(false);
          setVideoReady(true);
        }
      } catch {
        if (!disposed) {
          clearFallbackTimer();
          setVideoReady(false);
          setVideoFailed(true);
        }
      }
    };

    const loadVideo = () => {
      if (!video.getAttribute('src')) {
        video.src = MOTION_VIDEO_URL;
        video.load();
        fallbackTimer = window.setTimeout(() => {
          if (!disposed && video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) setVideoFailed(true);
        }, 6500);
      }
      void playIfReady();
    };

    const handleCanPlay = () => {
      void playIfReady();
    };

    const handleVideoError = () => {
      if (!disposed) {
        clearFallbackTimer();
        setVideoReady(false);
        setVideoFailed(true);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else {
        void playIfReady();
      }
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        clearFallbackTimer();
        video.pause();
        setVideoReady(false);
        setVideoFailed(true);
      } else if (isVisible) {
        setVideoFailed(false);
        loadVideo();
      }
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleVideoError);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionPreference.addEventListener('change', handleMotionPreferenceChange);

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible) loadVideo();
              else video.pause();
            },
            { threshold: 0.01 }
          )
        : null;

    if (observer) observer.observe(root);
    else {
      isVisible = true;
      loadVideo();
    }

    return () => {
      disposed = true;
      clearFallbackTimer();
      observer?.disconnect();
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleVideoError);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, []);

  return (
    <div ref={rootRef} className="hero-motion-backdrop" aria-hidden="true">
      {videoFailed && (
        <div className="hero-motion-backdrop__fallback">
          <StudioMotionField />
        </div>
      )}
      <video
        ref={videoRef}
        className={`hero-motion-backdrop__video${videoReady ? ' is-ready' : ''}${videoFailed ? ' is-failed' : ''}`}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
  );
};

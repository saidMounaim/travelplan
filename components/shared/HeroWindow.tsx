"use client";

import { useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";
import styles from "./hero.module.css";

/**
 * The footage is a camera pan, so it plays once as the window opens and rests on
 * its last frame. Looping it would jump back to the start.
 */
const HeroWindow = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    // Browsers can refuse playback (e.g. low power mode); the poster stays then.
    video.play().catch(() => {});
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeoutId = setTimeout(play, 700);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className={styles.pill}>
      <video
        ref={videoRef}
        className={styles.media}
        src="/hero.mp4"
        poster="/hero-poster.jpg"
        preload="auto"
        muted
        playsInline
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={play}
        aria-label="Replay the film"
        className={`${styles.replay} flex h-11 w-11 items-center justify-center rounded-full bg-foreground/60 text-white transition-colors hover:bg-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
      >
        <RotateCcw className="h-5 w-5" />
      </button>
    </div>
  );
};

export default HeroWindow;

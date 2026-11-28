"use client";

import { useEffect, useRef, useState } from "react";
import css from "./SolutionVideo.module.css";

const soundtrack = "/nastelbom-background-music-606712.mp3";

export default function SolutionVideo({ label, poster, src }) {
  const video = useRef(null);
  const audio = useRef(null);
  const toggle = useRef(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const media = video.current;
    const music = audio.current;
    let visible = false;
    let playing = false;
    let soundOn = true;
    let blocked = false;
    let disposed = false;

    function sync() {
      music.volume = 0.09 * media.volume;
      if (!visible || document.hidden || media.paused || media.ended || media.muted || !playing || !soundOn) {
        music.pause();
        return;
      }
      if (music.paused) {
        music.play().then(() => {
          if (disposed) return;
          blocked = false;
          setEnabled(soundOn);
        }).catch((error) => {
          if (disposed || error.name === "AbortError") return;
          blocked = true;
          setEnabled(false);
        });
      }
    }

    toggle.current = () => {
      soundOn = blocked || !soundOn;
      blocked = false;
      setEnabled(soundOn);
      sync();
    };

    function started() {
      playing = true;
      sync();
    }

    function stopped() {
      playing = false;
      sync();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      sync();
    }, { threshold: 0.35 });
    observer.observe(media);
    const interruptions = ["pause", "ended", "waiting", "seeking"];
    media.addEventListener("playing", started);
    interruptions.forEach((event) => media.addEventListener(event, stopped));
    media.addEventListener("volumechange", sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("pointerup", sync, true);
    document.addEventListener("keydown", sync, true);
    return () => {
      disposed = true;
      observer.disconnect();
      media.removeEventListener("playing", started);
      interruptions.forEach((event) => media.removeEventListener(event, stopped));
      media.removeEventListener("volumechange", sync);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("pointerup", sync, true);
      document.removeEventListener("keydown", sync, true);
      music.pause();
      toggle.current = null;
    };
  }, []);

  return (
    <div className={css.player}>
      <video ref={video} controls playsInline preload="none" poster={poster} src={src} aria-label={label} />
      <audio ref={audio} src={soundtrack} preload="none" loop />
      <button type="button" className={css.sound} aria-label="Background music" aria-pressed={enabled} onClick={() => toggle.current?.()}>
        {enabled ? "Music on" : "Enable music"}
      </button>
    </div>
  );
}

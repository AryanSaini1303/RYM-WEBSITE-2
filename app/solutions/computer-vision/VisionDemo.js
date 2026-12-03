"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { captionAt, captions, clock, events, inspection, stageAt, stages, zoneAt } from "./demoStory";
import css from "./VisionDemo.module.css";

const visionChapters = stages.map(({ name, time }) => ({ name, time }));

function renderVisionReadout([time]) {
  const { camera, name } = zoneAt(time);
  return (
    <>
      <span className={css.rec} aria-hidden="true" />
      {time < inspection.audit ? (
        <>
          <strong>{camera}</strong>
          <span>{name}</span>
        </>
      ) : (
        <>
          <strong>Audit log</strong>
          <span>{events.length} events</span>
        </>
      )}
    </>
  );
}

function renderVisionCaption(caption) {
  const [time, title, detail] = caption;
  const index = captions.indexOf(caption);
  const tone = time >= 10.85 && time < inspection.start ? "alert" : time >= inspection.flag && time < inspection.review ? "warn" : "ok";
  return (
    <>
      <span className={css.step} data-tone={tone}>
        Step {index + 1} of {captions.length} · {stages[stageAt(time)].name}
      </span>
      <strong>{title}</strong>
      <span>{detail}</span>
    </>
  );
}

const loadVisionScene = () =>
  import("./createPlant").then(({ createPlant }) => createPlant);

export default function VisionDemo() {
  return (
    <LandscapeReplay
      loadScene={loadVisionScene}
      captionAt={captionAt}
      renderReadout={renderVisionReadout}
      renderCaption={renderVisionCaption}
      chapters={visionChapters}
      formatClock={clock}
      theme="vision"
      duration={inspection.end}
      loop
      playbackVisibility={0.35}
      soundtrack="/nastelbom-background-music-606712.mp3"
      poster="/solutions/computer-vision.webp"
      posterAlt="Industrial camera monitoring a manufacturing floor"
      label="Illustrative computer vision simulation using synthetic data"
    />
  );
}

export function LandscapeReplay({
  loadScene,
  captionAt,
  poster,
  posterAlt,
  label: viewerLabel,
  cameraViews,
  cameraViewLabel = "Track view",
  duration = 30,
  loop = false,
  renderReadout,
  readoutClassName = css.replayReadout,
  playbackVisibility = 0,
  soundtrack,
  syncSoundtrack = false,
  backgroundMusic,
  theme,
  chapters,
  formatClock,
  renderCaption,
  renderOverlay,
}) {
  const canvas = useRef(null);
  const playback = useRef(null);
  const toggleSound = useRef(null);
  const changeView = useRef(null);
  const jumpTo = useRef(null);
  const clockRef = useRef(null);
  const chapterFills = useRef([]);
  const [caption, setCaption] = useState(() => captionAt(0));
  const [status, setStatus] = useState("loading");
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const capture = new URLSearchParams(window.location.search).has("rec");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const hasSound = Boolean(soundtrack && !capture && !reducedMotion);
    let audioContext;
    const tracks = [
      { url: soundtrack, volume: syncSoundtrack ? 0.16 : 0.09, sync: syncSoundtrack, offset: 0 },
      ...(backgroundMusic ? [{ url: backgroundMusic, volume: 0.035, offset: 0 }] : []),
    ];
    let soundOn = true;
    const audioRequest = new AbortController();
    let plant;
    let disposed = false;
    let visible = false;
    let playing = !capture && !reducedMotion;
    let animation = 0;
    let previous;
    let time = 0;
    let currentCaption = captionAt(0);

    // Updates the live clock and chapter progress without a React render each frame.
    function paint(seconds) {
      if (clockRef.current && formatClock) clockRef.current.textContent = formatClock(seconds);
      chapters?.forEach(({ time: start }, index) => {
        const end = chapters[index + 1]?.time ?? duration;
        const fill = Math.max(0, Math.min(1, (seconds - start) / (end - start)));
        chapterFills.current[index]?.style.setProperty("--fill", fill.toFixed(4));
      });
    }

    function suspend() {
      cancelAnimationFrame(animation);
      animation = 0;
      previous = undefined;
      stopSound();
    }

    function pause() {
      playing = false;
      suspend();
    }

    function stopSound() {
      for (const track of tracks) {
        if (!track.source) continue;
        track.offset = (track.offset + audioContext.currentTime - track.startedAt) % track.buffer.duration;
        track.source.stop();
        track.source.disconnect();
        track.source = undefined;
      }
    }

    function updateSound() {
      if (
        !hasSound ||
        !plant ||
        !playing ||
        !visible ||
        document.hidden ||
        !soundOn
      ) {
        stopSound();
        return;
      }
      if (audioContext?.state !== "running") {
        setSoundEnabled(false);
        return;
      }
      for (const track of tracks) {
        if (!track.buffer || track.source) continue;
        const source = audioContext.createBufferSource();
        source.buffer = track.buffer;
        source.loop = true;
        source.connect(track.gain);
        track.source = source;
        track.startedAt = audioContext.currentTime;
        source.start(0, track.sync ? time % track.buffer.duration : track.offset);
      }
      setSoundEnabled(tracks.some((track) => Boolean(track.source)));
    }

    function unlockSound() {
      if (!hasSound || !soundOn || audioContext?.state === "running") return;
      try {
        if (!audioContext) {
          audioContext = new AudioContext();
          for (const track of tracks) {
            track.gain = audioContext.createGain();
            track.gain.gain.value = track.volume;
            track.gain.connect(audioContext.destination);
            fetch(track.url, { signal: audioRequest.signal })
              .then((response) => {
                if (!response.ok) throw new Error("Unable to load replay soundtrack");
                return response.arrayBuffer();
              })
              .then((bytes) => audioContext.decodeAudioData(bytes))
              .then((buffer) => {
                if (disposed) return;
                track.buffer = buffer;
                updateSound();
              })
              .catch(() => {
                if (!disposed && !tracks.some((item) => item.source)) setSoundEnabled(false);
              });
          }
        }
        audioContext
          .resume()
          .then(() => {
            if (disposed) return;
            setSoundEnabled(soundOn);
            updateSound();
          })
          .catch(() => {
            if (!disposed) setSoundEnabled(false);
          });
      } catch {
        setSoundEnabled(false);
      }
    }

    toggleSound.current = () => {
      soundOn = audioContext?.state !== "running" || !soundOn;
      setSoundEnabled(soundOn);
      unlockSound();
      updateSound();
    };

    function updateVisibility() {
      if (visible && !document.hidden) {
        schedule();
        unlockSound();
        updateSound();
      } else {
        suspend();
      }
    }

    function schedule() {
      if (plant && playing && visible && !document.hidden && !animation)
        animation = requestAnimationFrame(tick);
    }

    function tick(now) {
      animation = 0;
      if (previous !== undefined) {
        const nextTime = time + (now - previous) / 1000;
        time = loop ? nextTime % duration : Math.min(duration, nextTime);
      }
      previous = now;
      plant.draw(time);
      paint(time);
      const nextCaption = captionAt(time);
      if (nextCaption !== currentCaption) {
        currentCaption = nextCaption;
        setCaption(nextCaption);
      }
      if (time === duration) {
        pause();
        setStatus("ended");
      }
      schedule();
    }

    playback.current = () => {
      if (playing) {
        pause();
        setStatus("paused");
      } else {
        if (time === duration) time = 0;
        playing = true;
        setStatus("playing");
        schedule();
        unlockSound();
        updateSound();
      }
    };

    changeView.current = (view) => {
      plant?.setView(view);
      plant?.draw(time);
    };

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible =
          entry.isIntersecting && entry.intersectionRatio >= playbackVisibility;
        updateVisibility();
      },
      { threshold: playbackVisibility },
    );
    intersection.observe(element);
    document.addEventListener("visibilitychange", updateVisibility);
    if (hasSound) {
      document.addEventListener("pointerup", unlockSound, true);
      document.addEventListener("click", unlockSound, true);
      document.addEventListener("keydown", unlockSound, true);
    }

    const resize = new ResizeObserver(() => {
      plant?.resize();
      plant?.draw(time);
    });

    function seek(seconds) {
      if (!plant) return;
      pause();
      time = Math.min(duration, Math.max(0, Number(seconds) || 0));
      plant.draw(time);
      paint(time);
      currentCaption = captionAt(time);
      setCaption(currentCaption);
      setStatus(time === duration ? "ended" : "paused");
    }

    jumpTo.current = (seconds) => {
      seek(seconds);
      playback.current?.();
    };

    Object.assign(window, {
      __LOOP: duration,
      __ready: false,
      __render(seconds) {
        flushSync(() => seek(seconds));
      },
    });

    async function prepare() {
      if (reducedMotion && !capture) {
        setStatus("static");
        return;
      }
      try {
        const createScene = await loadScene();
        if (disposed) return;
        plant = createScene(element);
        plant.resize();
        plant.draw(time);
        resize.observe(element);
        flushSync(() => setStatus(playing ? "playing" : "paused"));
        paint(time);
        Object.assign(window, { __ready: true });
        updateVisibility();
      } catch {
        plant?.dispose();
        plant = undefined;
        if (!disposed) setStatus("static");
      }
    }

    prepare();
    return () => {
      disposed = true;
      pause();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      if (hasSound) {
        document.removeEventListener("pointerup", unlockSound, true);
        document.removeEventListener("click", unlockSound, true);
        document.removeEventListener("keydown", unlockSound, true);
        audioRequest.abort();
        audioContext?.close().catch(() => {});
      }
      resize.disconnect();
      plant?.dispose();
      playback.current = null;
      toggleSound.current = null;
      changeView.current = null;
      jumpTo.current = null;
      delete window.__LOOP;
      delete window.__render;
      delete window.__ready;
    };
  }, [
    captionAt,
    duration,
    loadScene,
    loop,
    playbackVisibility,
    soundtrack,
    syncSoundtrack,
    backgroundMusic,
    chapters,
    formatClock,
  ]);

  const live = status !== "loading" && status !== "static";
  const label =
    status === "playing"
      ? "Pause animation"
      : status === "ended"
        ? "Replay animation"
        : "Play animation";

  return (
    <figure className={css.viewer} data-soundtrack={Boolean(soundtrack)} data-theme={theme} aria-label={viewerLabel}>
      {!live && (
        <Image
          src={poster}
          alt={posterAlt}
          fill
          sizes="(max-width: 1264px) 96vw, 1216px"
        />
      )}
      <canvas
        ref={canvas}
        className={live ? css.canvas : css.waiting}
        aria-hidden="true"
      />
      {live && (
        <>
          {cameraViews && (
            <label className={css.cameraView}>
              <span>{cameraViewLabel}</span>
              <select
                defaultValue=""
                onChange={(event) => changeView.current?.(event.target.value)}
              >
                {cameraViews.map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {renderReadout && (
            <div className={readoutClassName}>
              {renderReadout(caption)}
              {formatClock && <span ref={clockRef} className={css.clock} />}
            </div>
          )}
          {renderOverlay?.(caption)}
          <figcaption className={css.caption}>
            {renderCaption ? (
              renderCaption(caption)
            ) : (
              <>
                <strong>{caption[1]}</strong>
                <span>{caption[2]}</span>
              </>
            )}
          </figcaption>
          {chapters && (
            <nav className={css.chapters} aria-label="Demo chapters">
              {chapters.map(({ name, time }, index) => (
                <button
                  key={name}
                  type="button"
                  aria-current={
                    chapters.findLastIndex((chapter) => caption[0] >= chapter.time) === index
                      ? "step"
                      : undefined
                  }
                  onClick={() => jumpTo.current?.(time)}
                >
                  <span
                    aria-hidden="true"
                    className={css.chapterFill}
                    ref={(element) => {
                      chapterFills.current[index] = element;
                    }}
                  />
                  <span className={css.chapterName}>{name}</span>
                </button>
              ))}
            </nav>
          )}
          <button
            type="button"
            data-replay-control
            className={css.playback}
            aria-label={label}
            title={label}
            onClick={() => playback.current?.()}
          >
            <span
              aria-hidden="true"
              className={status === "playing" ? css.pause : css.play}
            />
          </button>
          {soundtrack && (
            <button
              type="button"
              className={`${css.playback} ${css.sound}`}
              aria-label="Replay sound"
              aria-pressed={soundEnabled}
              onClick={() => toggleSound.current?.()}
            >
              {soundEnabled ? "Sound on" : "Enable sound"}
            </button>
          )}
        </>
      )}
    </figure>
  );
}

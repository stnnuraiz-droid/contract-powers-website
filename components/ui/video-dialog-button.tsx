"use client";

import { useId, useRef } from "react";

import { CloseIcon, PlayIcon } from "./icons";

interface VideoDialogButtonProps {
  videoUrl?: string;
  label?: string;
  caption?: string;
  /** Poster layers (a graded photo + scrims) rendered behind the play control. */
  poster?: React.ReactNode;
  /** Plate caption on the poster, e.g. "FIG. 05 — Substation". */
  tag?: string;
  /** Poster image for the dialog's <video> (self-hosted files only), e.g. "/media/x-poster.jpg". */
  videoPoster?: string;
}

/**
 * YouTube / Vimeo links become embed URLs. Self-hosted files (a root-relative path,
 * or .webm / .mp4 / .m4v / .ogv) and anything else unrecognised play in <video>.
 */
function toEmbed(url: string): { kind: "iframe" | "video"; src: string } {
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0` };
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };
  // Self-hosted file: played natively (this also covers "/media/…" paths and any other direct URL).
  return { kind: "video", src: url };
}

/** 72px light play control with a soft halo. */
function PlayControl() {
  return (
    <span className="vid-play" aria-hidden="true">
      <span className="vid-disc">
        <PlayIcon />
      </span>
    </span>
  );
}

/**
 * Video card (design-spec §5.6): graded poster, centred play control, plate tag,
 * and the CMS label + caption underneath. With a video URL the card opens a
 * native modal <dialog> (Esc / backdrop / close button dismiss it, and closing
 * unloads the player so playback stops). Without one it renders as a static visual.
 */
export function VideoDialogButton({ videoUrl, label, caption, poster, tag, videoPoster }: VideoDialogButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const labelId = useId();
  const embed = videoUrl ? toEmbed(videoUrl) : null;

  const backdrop = (
    <>
      <div aria-hidden="true" className="vid-poster">
        {poster}
      </div>
      {tag ? (
        <span aria-hidden="true" className="vid-tag glass t-micro">
          <span className="node node-sm" />
          {tag}
        </span>
      ) : null}
    </>
  );

  const meta =
    label || caption ? (
      <p className="vid-meta">
        {label ? (
          <span id={labelId} className="t-ui text-[var(--text-1)]">
            {label}
          </span>
        ) : null}
        {caption ? <span className="t-caption text-[var(--text-3)]">{caption}</span> : null}
      </p>
    ) : null;

  if (!embed) {
    return (
      <div className="vid">
        <div className="vid-card">
          {backdrop}
          <div className="vid-hit">
            <PlayControl />
          </div>
        </div>
        {meta}
      </div>
    );
  }

  /**
   * Self-hosted files get one <video> that is created early (on hover / focus / touch of
   * the play button) with preload="auto", so playback starts instantly on click and a
   * reopen doesn't re-download. Closing pauses it. Embeds (YouTube/Vimeo) are created on
   * open and removed on close as before.
   */
  const ensureVideo = () => {
    const player = playerRef.current;
    if (!player || embed.kind !== "video") return null;
    if (videoRef.current) return videoRef.current;
    const element = document.createElement("video");
    // Muted + playsInline so autoplay is allowed on every browser (the film is silent).
    element.className = "size-full object-contain";
    element.muted = true;
    element.playsInline = true;
    element.controls = true;
    element.preload = "auto";
    if (videoPoster) element.poster = videoPoster;
    element.setAttribute("aria-label", label ?? "Platform overview video");
    element.src = embed.src;
    player.append(element);
    videoRef.current = element;
    return element;
  };

  const open = () => {
    const player = playerRef.current;
    if (player && embed.kind === "iframe") {
      player.innerHTML = "";
      const frame = document.createElement("iframe");
      frame.className = "size-full";
      frame.src = embed.src;
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      frame.title = label ?? "Platform overview video";
      player.append(frame);
    }
    dialogRef.current?.showModal();
    const video = ensureVideo();
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => {});
    }
  };

  const unload = () => {
    if (embed.kind === "video") {
      videoRef.current?.pause();
      return;
    }
    if (playerRef.current) playerRef.current.innerHTML = "";
  };

  return (
    <div className="vid">
      <div className="vid-card">
        {backdrop}
        <button
          type="button"
          onClick={open}
          onPointerEnter={ensureVideo}
          onFocus={ensureVideo}
          onTouchStart={ensureVideo}
          aria-haspopup="dialog"
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : "Play video"}
          className="vid-hit"
        >
          <PlayControl />
        </button>
      </div>
      {meta}
      <dialog
        ref={dialogRef}
        onClose={unload}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-label={label ?? "Platform overview video"}
        className="vid-dialog"
      >
        <div className="flex justify-end pb-[12px]">
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close video" className="vid-close">
            <CloseIcon />
          </button>
        </div>
        <div ref={playerRef} className="vid-player" />
      </dialog>
    </div>
  );
}

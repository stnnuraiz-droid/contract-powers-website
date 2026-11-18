"use client";

import Image from "next/image";
import { useRef } from "react";

import playIcon from "@/assets/icons/play.svg";

import { CloseIcon } from "./icons";

interface VideoDialogButtonProps {
  videoUrl?: string;
  label?: string;
  caption?: string;
}

/** YouTube / Vimeo links become embed URLs; anything else plays in <video>. */
function toEmbed(url: string): { kind: "iframe" | "video"; src: string } {
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0` };
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };
  return { kind: "video", src: url };
}

function PlayCircle() {
  return (
    <span className="flex size-[80px] items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-accent)] transition-transform group-hover:scale-105 lg:size-[104px]">
      <Image src={playIcon} alt="" width={32} height={32} />
    </span>
  );
}

/**
 * Play control (Figma 105:459). With a video URL it opens a native modal
 * <dialog> (Esc / backdrop / close button dismiss it, and closing unloads
 * the player so playback stops). Without one it renders as a static visual.
 */
export function VideoDialogButton({ videoUrl, label, caption }: VideoDialogButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const embed = videoUrl ? toEmbed(videoUrl) : null;

  const text = (
    <>
      {label ? <span className="font-eyebrow text-[18px] font-semibold text-[var(--color-foreground)]">{label}</span> : null}
      {caption ? <span className="font-eyebrow text-[15px] text-[var(--color-foreground-caption)]">{caption}</span> : null}
    </>
  );

  if (!embed) {
    return (
      <div className="flex flex-col items-center gap-[20px] text-center">
        <PlayCircle />
        {text}
      </div>
    );
  }

  const open = () => {
    const player = playerRef.current;
    if (player) {
      player.innerHTML = "";
      const element = document.createElement(embed.kind === "iframe" ? "iframe" : "video");
      element.src = embed.src;
      element.className = "size-full";
      if (element instanceof HTMLIFrameElement) {
        element.allow = "autoplay; fullscreen; picture-in-picture";
        element.allowFullscreen = true;
        element.title = label ?? "Platform overview video";
      } else {
        element.controls = true;
        element.autoplay = true;
      }
      player.append(element);
    }
    dialogRef.current?.showModal();
  };

  const unload = () => {
    if (playerRef.current) playerRef.current.innerHTML = "";
  };

  return (
    <>
      <button type="button" onClick={open} className="group flex cursor-pointer flex-col items-center gap-[20px] text-center">
        <PlayCircle />
        {text}
      </button>
      <dialog
        ref={dialogRef}
        onClose={unload}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-label={label ?? "Platform overview video"}
        className="m-auto w-[min(1100px,92vw)] bg-transparent p-0 backdrop:bg-[rgb(var(--color-band)/0.88)]"
      >
        <div className="flex justify-end pb-[12px]">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close video"
            className="flex size-[40px] items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] hover:border-[var(--color-accent)]"
          >
            <CloseIcon />
          </button>
        </div>
        <div ref={playerRef} className="aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-black" />
      </dialog>
    </>
  );
}

"use client";

import { useState } from "react";

export type DemoVideo = {
  title: string;
  text?: string;
  youtubeId?: string;
  file?: string;
  facebookUrl?: string;
  /** set true only after the video is confirmed to play inside the page */
  embed?: boolean;
  vertical?: boolean;
};

export default function DemoVideoCard({ v }: { v: DemoVideo }) {
  const [play, setPlay] = useState(false);
  const isFacebook = Boolean(v.facebookUrl);

  const frame = v.vertical
    ? "mx-auto aspect-[9/16] max-w-[300px]"
    : "aspect-video";

  return (
    <figure>
      <div
        className={`${frame} relative overflow-hidden rounded-2xl border border-[#e4ddcc] bg-black shadow-lg`}
      >
        {v.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
            title={v.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : v.file ? (
          <video src={v.file} controls preload="none" playsInline className="h-full w-full" />
        ) : isFacebook && v.embed && play ? (
          <iframe
            src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
              v.facebookUrl as string
            )}&show_text=false&autoplay=true`}
            title={v.title}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            scrolling="no"
            className="h-full w-full border-0"
          />
        ) : isFacebook && !v.embed ? (
          <a
            href={v.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch on Facebook: ${v.title}`}
            className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#0f3d2b] via-[#14573b] to-[#1f7a4d] p-6 text-center text-white"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#d9bd7a]/25 blur-2xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-[#9bd3a8]/20 blur-2xl"
            />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0f3d2b] shadow-xl transition group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="relative text-xs font-medium uppercase tracking-widest text-[#d9bd7a]">
              Watch on Facebook
            </span>
          </a>
        ) : isFacebook ? (
          <button
            type="button"
            onClick={() => setPlay(true)}
            aria-label={`Play video: ${v.title}`}
            className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#0f3d2b] via-[#14573b] to-[#1f7a4d] p-6 text-center text-white"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#d9bd7a]/25 blur-2xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-[#9bd3a8]/20 blur-2xl"
            />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0f3d2b] shadow-xl transition group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="relative text-xs font-medium uppercase tracking-widest text-[#d9bd7a]">
              Tap to play
            </span>
          </button>
        ) : null}
      </div>
      <figcaption className="mt-3">
        <span className="block font-serif text-lg text-[#0f3d2b]">{v.title}</span>
        {v.text ? <span className="mt-1 block text-sm text-[#4a554e]">{v.text}</span> : null}
        {isFacebook && v.embed ? (
          <a
            href={v.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-medium text-[#0f3d2b] underline underline-offset-4 hover:text-[#2f8f4e]"
          >
            Watch on Facebook
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}

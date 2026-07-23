"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type DemoPlayerProps = {
  title: string;
  poster?: string;
  videoSrc?: string;
  /** LinkedIn (or similar) embed URL — shown instead of a local video when set */
  embedSrc?: string;
  caption: string;
};

export function DemoPlayer({
  title,
  poster,
  videoSrc,
  embedSrc,
  caption,
}: DemoPlayerProps) {
  const [started, setStarted] = useState(false);
  const [missing, setMissing] = useState(false);

  if (embedSrc) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-white/12 bg-black/40">
        <div className="relative w-full bg-[#0a0a0a]" style={{ aspectRatio: "504 / 399" }}>
          <iframe
            src={embedSrc}
            title={title}
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
            loading="lazy"
            allow="encrypted-media; clipboard-write; web-share"
          />
        </div>
        <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-slate-400">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden rounded-2xl border border-white/12 bg-black/40">
      {!started || !videoSrc || missing ? (
        <button
          type="button"
          className="group relative block w-full text-left"
          onClick={() => {
            if (!videoSrc) {
              setMissing(true);
              return;
            }
            setStarted(true);
          }}
          aria-label={`Play demo: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster ?? "/demos/agent-poster.svg"}
            alt=""
            className="aspect-video w-full object-cover opacity-90"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/35">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[rgba(6,12,24,0.8)] px-4 py-2 text-sm text-white backdrop-blur-md group-hover:border-cyan-300/40">
              <Play size={16} aria-hidden />
              {videoSrc ? "Play muted demo" : "Demo clip pending"}
            </span>
          </span>
        </button>
      ) : (
        <video
          className="aspect-video w-full bg-black"
          controls
          muted
          playsInline
          autoPlay
          poster={poster}
          onError={() => setMissing(true)}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
      <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-slate-400">
        {missing
          ? `${caption} (video file not found yet — poster only).`
          : caption}
      </figcaption>
    </figure>
  );
}

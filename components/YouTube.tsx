"use client";
import { useState } from "react";

/**
 * Poster first, player on click: nothing loads from YouTube (scripts, cookies) until the visitor asks for it,
 * and the page doesn't pay for an iframe it may never use. Uses the privacy-enhanced nocookie domain.
 */
export function YouTube({ id, title, poster }: { id: string; title: string; poster?: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="yt">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button className="yt__poster" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`}>
          <img src={poster ?? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" loading="lazy" />
          <span className="yt__play" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}

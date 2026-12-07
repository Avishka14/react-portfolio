import React, { useState } from "react";
import { Play } from "lucide-react";
import { getYouTubeId } from "../../utils/getYouTubeId";
import "./YouTubeEmbed.css";

function YouTubeEmbed({ url, title = "Project demo video", className = "" }) {
  const videoId = getYouTubeId(url);

  // Store which video is playing so the thumbnail returns if the url changes
  const [playingId, setPlayingId] = useState(null);

  if (!videoId) return null;

  const isPlaying = playingId === videoId;

  return (
    <div className={`yt-embed ${className}`}>
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="yt-embed-btn"
          onClick={() => setPlayingId(videoId)}
          aria-label={`Play video: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
          />
          <span className="yt-embed-play">
            <Play size={24} fill="currentColor" strokeWidth={0} />
          </span>
        </button>
      )}
    </div>
  );
}

export default YouTubeEmbed;
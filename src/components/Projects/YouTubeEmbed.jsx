import React from "react";
import { getYouTubeId } from "../../utils/getYouTubeId";

function YouTubeEmbed({ url, title = "Project demo video", className = "" }) {
  const videoId = getYouTubeId(url);

  if (!videoId) return null;

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-black ${className}`}
    >
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube.com/embed/${videoId}?rel=0`}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}

export default YouTubeEmbed;
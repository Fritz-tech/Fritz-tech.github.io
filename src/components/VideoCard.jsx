import { Play } from "lucide-react";

// Thumbnail card for AI UGC and AI Film videos with play icon and duration
export default function VideoCard({ video, onOpen }) {
  const isVertical = video.aspect === "vertical";

  return (
    <button type="button" className="sub-card" onClick={() => onOpen(video)}>
      <div className={`video-thumb-wrap ${isVertical ? "vertical" : ""}`}>
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <span className="video-play-badge" aria-hidden="true">
          <Play size={42} fill="currentColor" />
        </span>
        {video.duration && <span className="video-duration">{video.duration}</span>}
      </div>
      <div className="sub-card-body">
        <h3 style={{ fontSize: "1.02rem", fontWeight: 700 }}>{video.title}</h3>
        {video.brand && (
          <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)", marginTop: "0.2rem" }}>
            {video.brand}
          </p>
        )}
      </div>
    </button>
  );
}

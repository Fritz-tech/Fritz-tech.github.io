import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Converts a YouTube watch/share URL into an embed URL
function getYouTubeEmbed(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1` : null;
}

// Lightbox player supporting local MP4s, YouTube embeds, and prev/next navigation
export default function VideoLightbox({ videos, activeIndex, onChangeIndex, onClose }) {
  const video = videos[activeIndex];
  const embedUrl = getYouTubeEmbed(video?.youtubeUrl);
  const isVertical = video?.aspect === "vertical";

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((activeIndex + 1) % videos.length);
      if (e.key === "ArrowLeft") onChangeIndex((activeIndex - 1 + videos.length) % videos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, videos.length, onChangeIndex, onClose]);

  if (!video) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={video.title} onClick={onClose}>
      <div
        className="modal-box"
        style={{ width: isVertical ? "min(400px, 100%)" : "min(820px, 100%)", background: "var(--dark)", color: "#ffffff", borderColor: "rgba(255,255,255,0.14)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="panel-header" style={{ marginBottom: "0.75rem" }}>
          <div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>{video.title}</h3>
            {video.brand && <p style={{ fontSize: "0.82rem", opacity: 0.7 }}>{video.brand}</p>}
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close video">
            <X size={20} />
          </button>
        </div>

        <div style={{ aspectRatio: isVertical ? "9 / 16" : "16 / 9", width: "100%", background: "#000", borderRadius: "12px", overflow: "hidden" }}>
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{ width: "100%", height: "100%", border: 0 }}
            />
          ) : (
            <video
              key={video.id}
              src={video.video}
              poster={video.thumbnail}
              controls
              autoPlay
              preload="metadata"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          )}
        </div>

        {videos.length > 1 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.85rem" }}>
            <button type="button" className="icon-close-btn" onClick={() => onChangeIndex((activeIndex - 1 + videos.length) % videos.length)} aria-label="Previous video">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="icon-close-btn" onClick={() => onChangeIndex((activeIndex + 1) % videos.length)} aria-label="Next video">
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

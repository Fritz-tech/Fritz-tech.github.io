import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ExternalLink, Code2 } from "lucide-react";

// Modal showing a software project's description, swipeable gallery, and links
export default function ProjectDetail({ project, onClose }) {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const images = project.gallery?.length ? project.gallery : [project.cover];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length, onClose]);

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (diff > 40) setIndex((i) => (i + 1) % images.length);
    if (diff < -40) setIndex((i) => (i - 1 + images.length) % images.length);
    setTouchStart(null);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header" style={{ marginBottom: "1rem" }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem" }}>{project.title}</h3>
            <div className="tag-row">
              {(project.tags || []).map((t) => (
                <span key={t} className="tag-pill">{t}</span>
              ))}
            </div>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close project">
            <X size={20} />
          </button>
        </div>

        <div
          style={{ position: "relative", borderRadius: "12px", overflow: "hidden", marginBottom: "1rem" }}
          onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          <img src={images[index]} alt={`${project.title} screenshot ${index + 1}`} style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} />
          {images.length > 1 && (
            <div style={{ display: "flex", justifyContent: "space-between", position: "absolute", inset: "50% 8px auto" }}>
              <button type="button" className="icon-close-btn" onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)} aria-label="Previous image">
                <ChevronLeft size={18} />
              </button>
              <button type="button" className="icon-close-btn" onClick={() => setIndex((i) => (i + 1) % images.length)} aria-label="Next image">
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        <p style={{ color: "var(--ink-soft)", lineHeight: 1.55, marginBottom: "1.2rem" }}>{project.description}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <ExternalLink size={16} /> Visit live site
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-secondary">
              <Code2 size={16} /> View code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

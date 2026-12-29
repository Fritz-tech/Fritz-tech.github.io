import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { SITE } from "../data/content";
import ProjectDetail from "./ProjectDetail";
import EbookCard, { EbookDetail } from "./EbookCard";
import VideoCard from "./VideoCard";
import VideoLightbox from "./VideoLightbox";                                                                                                                                                  

// Full-screen category panel with shared-element transition, tag filters, and sub-cards
export default function CategoryPanel({ category, onClose, onOverlayChange }) {
  const [tag, setTag] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedEbook, setSelectedEbook] = useState(null);
  const [videoIndex, setVideoIndex] = useState(null);
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape" && !selectedProject && !selectedEbook && videoIndex === null) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, selectedProject, selectedEbook, videoIndex]);

  useEffect(() => {
    onOverlayChange(Boolean(selectedProject || selectedEbook || videoIndex !== null));
  }, [selectedProject, selectedEbook, videoIndex, onOverlayChange]);

  const items = category.items || [];
  const allTags = ["All", ...new Set(items.flatMap((i) => i.tags || []))];
  const filtered = tag === "All" ? items : items.filter((i) => (i.tags || []).includes(tag));

  return (
    <motion.div layoutId={`cat-${category.id}`} className="panel-backdrop" role="dialog" aria-modal="true" aria-label={category.title}>
      <div className="panel-inner">
        <div className="panel-header">
          <div>
            <h2 className="section-serif-title">{category.title}</h2>
            <p className="section-subtitle">{category.blurb}</p>
          </div>
          <button ref={closeRef} type="button" className="icon-close-btn" onClick={onClose} aria-label="Close category">
            <X size={20} />
          </button>
        </div>

        {allTags.length > 1 && (
          <div className="filter-chips">
            {allTags.map((t) => (
              <button key={t} type="button" className={`chip-btn ${tag === t ? "active" : ""}`} onClick={() => setTag(t)}>
                {t}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <p style={{ padding: "3rem 0", textAlign: "center", color: "var(--ink-soft)" }}>{SITE.worksSection.emptyMessage}</p>
        ) : (
          <div className="sub-grid">
            {filtered.map((item, idx) => {
              if (category.type === "ebooks") {
                return <EbookCard key={item.id} ebook={item} onOpen={setSelectedEbook} />;
              }
              if (category.type === "videos") {
                return <VideoCard key={item.id} video={item} onOpen={() => setVideoIndex(idx)} />;
              }
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  className="sub-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedProject(item)}
                >
                  <img src={item.cover} alt={item.title} className="sub-card-img" loading="lazy" />
                  <div className="sub-card-body">
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700 }}>{item.title}</h3>
                    <div className="tag-row">
                      {(item.tags || []).map((t) => <span key={t} className="tag-pill">{t}</span>)}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {selectedProject && <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />}
      {selectedEbook && <EbookDetail ebook={selectedEbook} onClose={() => setSelectedEbook(null)} />}
      {videoIndex !== null && (
        <VideoLightbox videos={filtered} activeIndex={videoIndex} onChangeIndex={setVideoIndex} onClose={() => setVideoIndex(null)} />
      )}
    </motion.div>
  );
}

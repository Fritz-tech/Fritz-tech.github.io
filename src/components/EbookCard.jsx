import { useEffect } from "react";
import { X, BookOpen, ShoppingBag } from "lucide-react";

// Book-style 3D card for ebooks and its detail modal
export function EbookDetail({ ebook, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={ebook.title} onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header" style={{ marginBottom: "1rem" }}>
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem" }}>{ebook.title}</h3>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close ebook">
            <X size={20} />
          </button>
        </div>
        <div className="about-top" style={{ marginBottom: "1.2rem" }}>
          <img src={ebook.cover} alt={ebook.title} style={{ width: "140px", borderRadius: "10px", boxShadow: "0 10px 24px rgba(27,20,16,0.18)" }} />
          <div>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.55 }}>{ebook.description}</p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", marginTop: "0.75rem" }}>
              {ebook.pages} pages · {ebook.price}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          {ebook.previewPdf && (
            <a href={ebook.previewPdf} target="_blank" rel="noreferrer" className="btn-secondary">
              <BookOpen size={16} /> {ebook.previewLabel || "Read preview"}
            </a>
          )}
          {ebook.buyUrl && (
            <a href={ebook.buyUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <ShoppingBag size={16} /> Get it ({ebook.price})
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// Sub-card styled like a physical book with spine and 3D hover tilt
export default function EbookCard({ ebook, onOpen }) {
  return (
    <button type="button" className="ebook-card" onClick={() => onOpen(ebook)}>
      <div className="ebook-cover-wrap">
        <img src={ebook.cover} alt={ebook.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <span className="ebook-spine" aria-hidden="true" />
      </div>
      <div style={{ marginTop: "0.65rem" }}>
        <h3 style={{ fontSize: "1.02rem", fontWeight: 700 }}>{ebook.title}</h3>
        <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>
          {ebook.pages} pages · {ebook.price}
        </p>
      </div>
    </button>
  );
}

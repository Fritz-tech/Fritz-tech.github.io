import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "../data/content";

// Hide the Reviews link while there are no reviews
const NAV = SITE.nav.filter((i) => i.target !== "#reviews" || SITE.reviews.length > 0);

// Floating white pill navbar with scroll-spy and full-screen mobile menu
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const targets = NAV.map((i) => document.querySelector(i.target)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { threshold: 0.4 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e, target) => {
    e.preventDefault();
    setActive(target);
    setOpen(false);
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header>
      <nav className="top-nav" aria-label="Main navigation">
        <ul className="nav-links">
          {NAV.map((item) => {
            const isBook = item.target === "#booking";
            const isActive = active === item.target ? "active" : "";
            return (
              <li key={item.target} className={isBook ? "nav-book-li" : ""}>
                <a
                  href={item.target}
                  className={`nav-link ${isBook ? "nav-link-book" : ""} ${isActive}`}
                  onClick={(e) => handleClick(e, item.target)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="nav-menu-btn"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label="Open menu"
        >
          <Menu size={16} />
          <span>Menu</span>
        </button>
      </nav>

      {open && (
        <div className="nav-fullscreen-menu" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button
            type="button"
            className="icon-close-btn"
            style={{ position: "absolute", top: 18, right: 18 }}
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
          {NAV.map((item) => (
            <a
              key={item.target}
              href={item.target}
              className={active === item.target ? "active" : ""}
              onClick={(e) => handleClick(e, item.target)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

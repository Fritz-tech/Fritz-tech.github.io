import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SITE } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import SocialIcons from "./SocialIcons";
import WhatsAppButton from "./WhatsAppButton";

// Interactive 3D lanyard ID badge that swings, tilts, and flips front/back
export default function Badge() {
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced || paused) return;
    const id = setInterval(() => setFlipped((f) => !f), 5500);
    return () => clearInterval(id);
  }, [reduced, paused]);

  const handleMove = (e) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  return (
    <motion.div
      className="lanyard-wrap"
      animate={reduced ? undefined : { rotate: [-1.4, 1.4, -1.4] }}
      transition={reduced ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setTilt({ x: 0, y: 0 });
      }}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="lanyard-strap" aria-hidden="true" />
      <div className="lanyard-clip" aria-hidden="true" />

      <div
        className="badge-holder"
        role="button"
        tabIndex={0}
        aria-label="Creator ID badge, press to flip"
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={handleKey}
        onMouseMove={handleMove}
      >
        <motion.div
          className="badge-flipper"
          animate={{
            rotateY: flipped ? 180 : 0,
            rotateX: tilt.y,
            rotateZ: tilt.x * 0.15,
          }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
        >
          <div className="badge-face">
            <div className="badge-band">
              <span>{SITE.hero.badgeBand}</span>
              <span>{SITE.hero.drop}</span>
            </div>

            <div>
              <h1 className="badge-name">{SITE.owner.name}</h1>
              <div className="badge-sub-row">
                <span className="badge-subtitle">{SITE.hero.subtitle}</span>
                <span className="badge-script">{SITE.hero.scriptNote}</span>
              </div>
            </div>

            <div className="badge-photo-row">
              <img
                src={SITE.owner.photo}
                alt={SITE.owner.name}
                className="badge-photo"
              />
              <span className="badge-stamp">{SITE.hero.stamp}</span>
            </div>

            <div className="badge-fields">
              <div>
                <div className="badge-field-label">Name</div>
                <div className="badge-field-val">{SITE.owner.shortName}</div>
              </div>
              <div>
                <div className="badge-field-label">Based In</div>
                <div className="badge-field-val">{SITE.owner.location}</div>
              </div>
              <div className="badge-field-full">
                <div className="badge-field-label">Occupation</div>
                <div className="badge-field-val">{SITE.owner.roles[0]}</div>
              </div>
            </div>
          </div>

          <div
            className="badge-face badge-face-back"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="section-serif-title">
              {SITE.hero.backTitle}
            </h2>
            <SocialIcons />
            <WhatsAppButton label={SITE.whatsapp.display} />
            <a href="#booking" className="btn-primary">
              {SITE.hero.backBookLabel}
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

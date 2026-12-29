import { SITE } from "../data/content";
import Badge from "./Badge";
import SideWords from "./SideWords";
import StatusTracker from "./StatusTracker";
import TypingLine from "./TypingLine";
import Ticker from "./Ticker";

// Full-height Warm Orange hero with lanyard badge, status tracker, and ticker strip
export default function Hero() {
  const words = SITE.hero.sideWords;

  return (
    <section id="hero" className="page-section hero-section">
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />
      <div className="blob blob-3" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-stage">
          <SideWords words={words.slice(0, 2)} side="left" />
          <Badge />
          <SideWords words={words.slice(2, 4)} side="right" />
        </div>

        <StatusTracker />

        <div className="hero-bottom-bar">
          <TypingLine />
          <a href="#works" className="scroll-hint">
            {SITE.hero.scrollHint}
          </a>
        </div>
      </div>

      <Ticker />
    </section>
  );
}

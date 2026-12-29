import { useState, useEffect } from "react";

// Reads and updates the URL hash (e.g. #/works/ugc) so categories are linkable
export function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash || "");

  useEffect(() => {
    const onChange = () => setHash(window.location.hash || "");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const match = hash.match(/^#\/works\/([^/]+)$/);
  const activeCategoryId = match ? decodeURIComponent(match[1]) : null;

  const openCategory = (id) => {
    window.location.hash = `#/works/${encodeURIComponent(id)}`;
  };

  const closeCategory = () => {
    if (window.location.hash.startsWith("#/works/")) {
      window.history.back();
    }
  };

  return { activeCategoryId, openCategory, closeCategory };
}

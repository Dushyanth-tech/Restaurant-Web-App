import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Place this once inside your <BrowserRouter>, alongside <Routes>.
 * Whenever the URL has a hash (e.g. navigating to "/#contact" from
 * another page), it waits for the target page to render, then
 * smooth-scrolls to the element with that id. With no hash, it
 * resets scroll to the top on route change, like a normal SPA.
 *
 * On the initial page load (including a refresh), it always starts
 * at the top and ignores any hash already in the URL — hash-scrolling
 * only happens as a result of an actual in-app navigation.
 *
 * Note: this compares against location.key (captured once, via a lazy
 * ref initializer) rather than a boolean flag that flips inside the
 * effect. A boolean flag breaks under React 18 Strict Mode in dev,
 * which intentionally runs effects twice on mount — the flag would
 * already read "false" on the second run and wrongly trigger a
 * hash-scroll. Comparing location.key is safe because the key hasn't
 * changed between those two back-to-back invocations.
 */
function ScrollToHash() {
  const location = useLocation();
  const initialKey = useRef(location.key).current;

  useEffect(() => {
    if (location.key === initialKey) {
      // Still the page we loaded/refreshed on — ignore any hash.
      window.scrollTo({ top: 0 });
      return;
    }

    if (location.hash) {
      const id = location.hash.replace("#", "");
      // small delay lets the destination page's content mount first
      const timeout = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
      return () => clearTimeout(timeout);
    }

    window.scrollTo({ top: 0 });
  }, [location, initialKey]);

  return null;
}

export default ScrollToHash;
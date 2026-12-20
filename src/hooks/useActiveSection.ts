import { useEffect, useState } from "react";

/**
 * Returns the href (e.g. "#about") of the section currently at the top of the screen,
 * so the header can underline the matching nav link.
 *
 * @param hrefs  In-page links in page order, e.g. ["#main", "#skills", ...].
 * @param offset How far below the top of the viewport a section must reach to count as
 *               active. Roughly the sticky header's height plus a little.
 */
export function useActiveSection(hrefs: readonly string[], offset = 120) {
  const [active, setActive] = useState(hrefs[0]);

  useEffect(() => {
    const onScroll = () => {
      // The last section whose top has scrolled past the offset wins.
      let current = hrefs[0];
      for (const href of hrefs) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= offset) current = href;
      }
      // Near the very top, always highlight the first link ("Home").
      if (window.scrollY < 40) current = hrefs[0];
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hrefs, offset]);

  return active;
}

import { useEffect, useRef } from "react";

/**
 * IntersectionObserver-based scroll reveal.
 * Adds the `is-visible` class once when the element enters the viewport.
 */
export function useScrollReveal(options = {}) {
  const { rootMargin = "0px 0px -10% 0px", threshold = 0.2 } = options;
  const ref = useRef(null);
  const hasRevealedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (hasRevealedRef.current) {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          hasRevealedRef.current = true;
          observer.disconnect();
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return ref;
}


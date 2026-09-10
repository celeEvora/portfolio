document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealElements = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-left]"),
  );

  if (revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const el = entry.target as HTMLElement;

          if (el.dataset.delay) {
            el.style.transitionDelay = `${el.dataset.delay}ms`;
          }

          el.classList.add("revealed");
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    revealElements.forEach((el) => observer.observe(el));
  }
}

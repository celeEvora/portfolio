const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
  .matches;

// Console greeting
const isEs = document.documentElement.lang === "es";
console.log(
  `%c
  ___      _        _
 / __|___ | |___ __| |_ ___
| (__/ -_)| / -_|_-<  _/ -_)
 \\___\\___||_\\___/__/\\__\\___|
`,
  "color:#7dd3fc;font-family:monospace",
);
console.log(
  isEs
    ? "👋 ¿Mirando el código? Me gusta tu estilo. Escríbeme: celeste.melissa.evora@gmail.com"
    : "👋 Poking around in the console? I like your style. Write me: celeste.melissa.evora@gmail.com",
);

if (finePointer && !reducedMotion) {
  // Custom cursor
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  dot.setAttribute("aria-hidden", "true");
  ring.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot);
  document.documentElement.classList.add("has-cursor");

  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;
  let ticking = false;

  // Only animate while the ring is catching up; idle = zero work per frame.
  const tick = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) {
      requestAnimationFrame(tick);
    } else {
      ticking = false;
    }
  };

  window.addEventListener(
    "mousemove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!dot.classList.contains("is-visible")) {
        rx = mx;
        ry = my;
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      const target = e.target as Element | null;
      ring.classList.toggle(
        "is-hover",
        !!target?.closest("a, button, [data-tilt]"),
      );
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(tick);
      }
    },
    { passive: true },
  );

  document.addEventListener("mouseleave", () => {
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
  });

  // Magnetic buttons
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    let raf = 0;
    el.addEventListener("mousemove", (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate3d(${dx * 0.25}px, ${dy * 0.35}px, 0)`;
      });
    });
    el.addEventListener("mouseleave", () => {
      cancelAnimationFrame(raf);
      el.style.transform = "";
    });
  });

  // Tilt cards
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

// Easter egg: Konami code cycles the accent color for a few seconds
const konami = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
let progress = 0;
let partying = false;

function party() {
  if (partying) return;
  partying = true;
  const root = document.documentElement;
  const color = (h: number) =>
    `oklch(0.88 0.22 ${h % 360})`;
  const start = performance.now();
  const duration = 6000;

  const restore = () => {
    root.style.removeProperty("--accent");
    partying = false;
  };

  if (reducedMotion) {
    root.style.setProperty("--accent", color(Math.random() * 360));
    setTimeout(restore, duration);
    return;
  }

  const frame = (now: number) => {
    const elapsed = now - start;
    if (elapsed >= duration) return restore();
    root.style.setProperty("--accent", color(125 + elapsed * 0.25));
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

window.addEventListener("keydown", (e) => {
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  progress = key === konami[progress] ? progress + 1 : key === konami[0] ? 1 : 0;
  if (progress === konami.length) {
    progress = 0;
    party();
  }
});

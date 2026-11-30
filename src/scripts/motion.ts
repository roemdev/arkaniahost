import { animate, inView, stagger } from "motion";

export function initMotionReveals(): void {
  if (typeof window === "undefined") return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealNodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
  const staggerGroups = document.querySelectorAll<HTMLElement>("[data-stagger-group]");

  if (prefersReduced) {
    revealNodes.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    staggerGroups.forEach((group) => {
      group.querySelectorAll<HTMLElement>("[data-stagger-item]").forEach((item) => {
        item.style.opacity = "1";
        item.style.transform = "none";
      });
    });
    return;
  }

  revealNodes.forEach((el) => {
    if (el.dataset.motionBound) return;
    el.dataset.motionBound = "true";

    const delay = Number(el.dataset.delay ?? 0);
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";

    inView(
      el,
      () => {
        animate(
          el,
          { opacity: [0, 1], y: [18, 0] },
          { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] },
        );
      },
      { amount: 0.12 },
    );
  });

  staggerGroups.forEach((group) => {
    if (group.dataset.motionBound) return;
    group.dataset.motionBound = "true";

    const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
    if (!items.length) return;

    items.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(16px)";
    });

    inView(
      group,
      () => {
        animate(
          items,
          { opacity: [0, 1], y: [16, 0] },
          {
            duration: 0.48,
            delay: stagger(0.065),
            ease: [0.22, 1, 0.36, 1],
          },
        );
      },
      { amount: 0.1 },
    );
  });
}

initMotionReveals();
document.addEventListener("astro:after-swap", initMotionReveals);

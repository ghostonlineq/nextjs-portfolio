let animationFrame: number | null = null;

export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  if (animationFrame !== null) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  const scrollMarginTop =
    Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
  const startY = window.scrollY;
  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + startY - scrollMarginTop,
  );
  const distance = targetY - startY;

  if (
    Math.abs(distance) < 1 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    window.scrollTo(0, targetY);
    return;
  }

  const duration = 1000;
  let startTime: number | null = null;

  const animate = (time: number) => {
    if (startTime === null) startTime = time;

    const progress = Math.min((time - startTime) / duration, 1);
    const easedProgress =
      progress < 0.5
        ? 4 * progress ** 3
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo(0, startY + distance * easedProgress);

    if (progress < 1) {
      animationFrame = window.requestAnimationFrame(animate);
    } else {
      animationFrame = null;
    }
  };

  animationFrame = window.requestAnimationFrame(animate);
}

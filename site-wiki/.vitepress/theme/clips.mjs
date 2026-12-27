// Plays the silent feature clips like moving pictures: each one while it is on screen, none for a
// visitor who asked for less motion (the clip keeps its play button).
const CLIP = "video.sm-demo";
const SHOWN = 0.35;

let watcher = null;

export const watchClips = () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  watcher?.disconnect();
  watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  }, { threshold: SHOWN });
  for (const clip of document.querySelectorAll(CLIP)) {
    clip.muted = true;
    watcher.observe(clip);
  }
};

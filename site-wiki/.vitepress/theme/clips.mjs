// Plays the silent feature clips like moving pictures: each one while it is on screen, none for a
// visitor who asked for less motion (that clip keeps its control bar). A click, Space or Enter stops
// a clip and starts it again.
const CLIP = "video.sm-demo";
const SHOWN = 0.35;
const WATCH = ".sm-watch";
const PLAYER = "https://www.youtube-nocookie.com/embed/";

// The guide video takes the place of the clip and starts at once: the click on the button is the only one.
const watchVideo = (event) => {
  event.preventDefault();
  const button = event.currentTarget;
  const player = document.createElement("iframe");
  // A page without a video of its own plays its part of the long one: "id?start=34&end=54".
  const [id, part] = button.dataset.video.split("?");
  player.src = `${PLAYER}${id}?autoplay=1${part ? `&${part}` : ""}`;
  player.title = button.textContent;
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  button.parentElement.querySelector(CLIP)?.replaceWith(player);
  button.remove();
};

let watcher = null;

const toggle = (clip) => {
  clip.dataset.stopped = clip.paused ? "" : "yes";
  if (clip.paused) clip.play().catch(() => {});
  else clip.pause();
};

const onKey = (event) => {
  if (event.key !== " " && event.key !== "Enter") return;
  event.preventDefault();
  toggle(event.currentTarget);
};

export const watchClips = () => {
  for (const button of document.querySelectorAll(WATCH)) button.onclick = watchVideo;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  watcher?.disconnect();
  watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && !target.dataset.stopped) target.play().catch(() => {});
      else if (!isIntersecting) target.pause();
    }
  }, { threshold: SHOWN });
  for (const clip of document.querySelectorAll(CLIP)) {
    clip.muted = true;
    clip.controls = false;
    clip.tabIndex = 0;
    clip.onclick = () => toggle(clip);
    clip.onkeydown = onKey;
    watcher.observe(clip);
  }
};

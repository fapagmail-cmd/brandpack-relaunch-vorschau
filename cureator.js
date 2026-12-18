const cureatorFrames = document.querySelectorAll('.cureator-frame');
let cureatorFrameRequest = 0;

function clampProgress(progress) {
  return Math.min(1, Math.max(0, progress));
}

function updateCureatorFrames() {
  const viewportHeight = window.innerHeight;
  cureatorFrames.forEach((frame, index) => {
    const { top } = frame.parentElement.getBoundingClientRect();
    const offset = frame.offsetTop;
    const progress = (viewportHeight * .95 - top - offset) / (viewportHeight * .32);
    const nextFrame = index === 0
      ? (window.scrollY - viewportHeight * .05) / (viewportHeight * .22)
      : (progress - .85) / .95;
    frame.style.setProperty('--reveal', clampProgress(progress));
    frame.style.setProperty('--next-frame', clampProgress(nextFrame));
  });
  cureatorFrameRequest = 0;
}

function scheduleCureatorFrames() {
  if (!cureatorFrameRequest) cureatorFrameRequest = requestAnimationFrame(updateCureatorFrames);
}

cureatorFrames.forEach(frame => frame.setAttribute('data-scroll-frame', ''));
window.addEventListener('scroll', scheduleCureatorFrames, { passive: true });
window.addEventListener('resize', scheduleCureatorFrames);
window.addEventListener('pageshow', scheduleCureatorFrames);
document.fonts.ready.then(scheduleCureatorFrames);
updateCureatorFrames();

const stage = document.querySelector('.cureator-stage');
const pictograms = [...stage.querySelectorAll('img')];
const sections = [...document.querySelectorAll('.cureator-step')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let frameRequest = 0;

function updatePictograms() {
  const [opening, choice, rise, cureators, closing] = sections.map(section => section.getBoundingClientRect());
  const milestones = [opening.top + opening.height * .55, choice.top, choice.top + choice.height * .55, rise.top, cureators.top, closing.top];
  const stageBounds = stage.getBoundingClientRect();
  const playhead = stageBounds.top + stageBounds.height / 2;
  const fadeDistance = reducedMotion.matches ? 0 : Math.min(110, window.innerHeight * .14);
  const upcoming = milestones.findIndex(point => point > playhead);
  const active = upcoming === -1 ? pictograms.length - 1 : upcoming;
  const fade = active > 0 && fadeDistance > 0
    ? Math.min(1, (playhead - milestones[active - 1]) / fadeDistance)
    : 1;

  pictograms.forEach((image, index) => {
    let opacity = 0;
    if (index === active) opacity = fade;
    if (index === active - 1) opacity = active === 3 && fade < 1 ? 1 : 1 - fade;
    image.style.opacity = opacity;
  });
  frameRequest = 0;
}

function schedulePictograms() {
  if (!frameRequest) frameRequest = requestAnimationFrame(updatePictograms);
}

window.addEventListener('scroll', schedulePictograms, { passive: true });
window.addEventListener('resize', schedulePictograms);
window.addEventListener('pageshow', schedulePictograms);
reducedMotion.addEventListener('change', schedulePictograms);
document.fonts.ready.then(schedulePictograms);
updatePictograms();

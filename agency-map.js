const mapChoice = document.querySelector('.agency-map-choice');
const mapFrame = document.querySelector('.agency-map-frame');
const mapTemplate = document.querySelector('#agency-map-template');
const mapOpen = document.querySelector('#agency-map-open');
const mapDismiss = document.querySelector('.agency-map-dismiss');
const mapClose = document.querySelector('#agency-map-close');

mapOpen.hidden = false;
mapOpen.addEventListener('click', () => {
  mapFrame.replaceChildren(mapTemplate.content.cloneNode(true));
  mapChoice.hidden = true;
  mapDismiss.hidden = false;
  mapClose.focus({ preventScroll: true });
});

mapClose.addEventListener('click', () => {
  mapFrame.replaceChildren();
  mapDismiss.hidden = true;
  mapChoice.hidden = false;
  mapOpen.focus({ preventScroll: true });
});

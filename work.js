// Native Details bleiben auch ohne JavaScript über Bildklick und Tastatur bedienbar.
document.querySelectorAll('details.work-image').forEach(panel => {
  const summary = panel.querySelector('summary');
  const close = panel.querySelector('.image-info-close');
  close.addEventListener('click', () => {
    panel.open = false;
    summary.focus({preventScroll:true});
  });
  panel.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !panel.open) return;
    event.preventDefault();
    panel.open = false;
    summary.focus({preventScroll:true});
  });
});

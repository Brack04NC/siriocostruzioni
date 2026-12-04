document.querySelectorAll('[data-preview-controls]').forEach(controls => {
  const [previous, next] = controls.querySelectorAll('button');
  const track = document.getElementById(previous.getAttribute('aria-controls'));
  const [first, second] = track.children;

  function updateControls() {
    const end = track.scrollWidth - track.clientWidth;
    controls.hidden = end <= 1;
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= end - 1));
  }

  function move(direction) {
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    track.scrollBy({left: direction * step, behavior: 'instant'});
    updateControls();
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, {passive: true});
  new ResizeObserver(updateControls).observe(track);
  updateControls();
});

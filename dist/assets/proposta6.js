(() => {
  const region = document.querySelector('.s6-showcase');
  if (!region) return;
  const slides = [...region.querySelectorAll('[data-slide]')];
  const buttons = [...region.querySelectorAll('[data-show-slide]')];
  const controls = region.querySelector('.s6-slide-controls');
  const status = region.querySelector('.s6-slide-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let selected = 0;
  let pendingPhoto;
  let photoReveal;

  function revealPhoto(image) {
    if (reducedMotion.matches || !image.animate) return;
    photoReveal = image.animate([
      {opacity: 0.78, transform: 'scale(1.035)'},
      {opacity: 1, transform: 'scale(1)'}
    ], {duration: 220, easing: 'cubic-bezier(0.23, 1, 0.32, 1)'});
  }

  function onPhotoLoad(event) {
    pendingPhoto = undefined;
    revealPhoto(event.currentTarget);
  }

  function cancelReveal() {
    pendingPhoto?.removeEventListener('load', onPhotoLoad);
    pendingPhoto = undefined;
    photoReveal?.cancel();
    photoReveal = undefined;
  }

  const select = (index, useMotion = false) => {
    if (index === selected) return;
    selected = index;
    cancelReveal();
    const showMotion = useMotion && !reducedMotion.matches;
    region.toggleAttribute('data-photo-motion', showMotion);
    slides.forEach((slide,i) => { slide.hidden = i !== index; });
    buttons.forEach((button,i) => { button.setAttribute('aria-pressed', String(i === index)); });
    status.textContent = `0${index + 1} / 0${slides.length}`;

    if (!showMotion) return;
    const photo = slides[index].querySelector('img');
    if (photo.complete && photo.naturalWidth) {
      revealPhoto(photo);
    } else {
      pendingPhoto = photo;
      photo.addEventListener('load', onPhotoLoad, {once: true});
    }
  };

  reducedMotion.addEventListener?.('change', cancelReveal);
  controls.hidden = false;
  status.hidden = false;
  buttons.forEach((button,index) => {
    button.addEventListener('click', event => select(index, event.detail > 0));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % slides.length;
      if (event.key === 'ArrowLeft') next = (index + slides.length - 1) % slides.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = slides.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        select(next);
        buttons[next].focus();
      }
    });
  });
})();

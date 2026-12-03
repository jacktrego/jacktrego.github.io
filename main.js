// Custom cursor (mouse/trackpad only; CSS hides it on touch screens)
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursor.classList.add('active');
});
document.querySelectorAll('a').forEach(a => {
  a.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  a.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// Home page: preview that follows the cursor while hovering a project
const hoverImages = document.querySelectorAll('.hover-image');
if (hoverImages.length) {
  document.addEventListener('mousemove', e => {
    hoverImages.forEach(img => {
      img.style.transform = `translate(${e.clientX - 170}px, ${e.clientY - img.offsetHeight - 16}px)`;
    });
  });
  document.querySelectorAll('.project-link').forEach(link => {
    const img = document.getElementById(link.dataset.hover);
    if (!img) return;
    const video = img.querySelector('video');
    link.addEventListener('mouseenter', () => {
      img.classList.add('visible');
      if (video) video.play().catch(() => {});
    });
    link.addEventListener('mouseleave', () => {
      img.classList.remove('visible');
      if (video) video.pause();
    });
  });
}

// Fade header on scroll
const header = document.getElementById('site-header');
if (header && header.classList.contains('fades')) {
  // On project pages, fade in step with scrolling so the header is fully
  // gone before the first image/video reaches its bottom edge.
  const firstAsset = document.querySelector('.project-content > :first-child');
  if (firstAsset) {
    const FADE_DISTANCE = 30; // px of scroll over which the header fades
    const GAP = 8;            // header is fully hidden this far above the asset
    const update = () => {
      const space = firstAsset.getBoundingClientRect().top - header.getBoundingClientRect().bottom - GAP;
      const opacity = Math.min(Math.max(space / FADE_DISTANCE, 0), 1);
      header.style.opacity = opacity;
      header.style.pointerEvents = opacity === 0 ? 'none' : '';
    };
    header.style.transition = 'none';
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  } else {
    window.addEventListener('scroll', () => {
      header.classList.toggle('hidden', window.scrollY > 60);
    });
  }
}

// Videos marked data-lazy only load and play when near the screen
const lazyVideos = document.querySelectorAll('video[data-lazy]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    });
  }, { rootMargin: '100% 0px' });
  lazyVideos.forEach(v => observer.observe(v));
} else {
  lazyVideos.forEach(v => { v.autoplay = true; v.play().catch(() => {}); });
}

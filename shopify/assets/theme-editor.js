document.addEventListener('shopify:section:load', function (event) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-animation--active');
        }
      });
    },
    {
      threshold: 0.25,
    }
  );

  document.querySelectorAll('.scroll-animation').forEach((el, i) => {
    observer.observe(el);
  });

  document.querySelectorAll('.section-slider .splide').forEach((splide) => {
    const sliders = new Splide(splide).mount();

    if (splide.classList.contains('splide__pagination--counter') && splide.classList.contains('splide--ltr')) {
      sliders.on('autoplay:playing', function (rate) {
        const activePagination = document.querySelector(
          '.section-slider .splide__pagination--counter .splide__pagination--ltr .splide__pagination__page.is-active'
        );
        if (activePagination) activePagination.style.width = `${rate * 100}%`;
      });
    }
  });

  const video = document.querySelector('.js-youtube') || document.querySelector('.js-vimeo');
  if (video) {
    const videoSrc = video.src;
    const mediaObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.src = videoSrc;
          } else {
            entry.target.removeAttribute('src');
          }
          //mediaObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.25,
      }
    );

    mediaObserver.observe(video);
  }
});

document.addEventListener('shopify:section:load', function(event) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {      
        if(entry.isIntersecting){
          entry.target.classList.add('active');
        }
      });
    },
    {
      threshold: 0.25
    }
  );

  document.querySelectorAll('.scroll-animation').forEach((el, i) => {
    observer.observe(el);
  });

  document.querySelectorAll('.splide').forEach((splide) => {
    const splide = new Splide(el);          
    splide.mount();      
  });  

  const video = document.querySelector('.js-youtube') || document.querySelector('.js-vimeo')
  if(video) {
    const videoSrc = video.src
    const mediaObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {                                                                                    
          if(entry.isIntersecting){
            entry.target.src = videoSrc                              
          } else {
            entry.target.removeAttribute('src')                              
          }
          //mediaObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.25
      }
    );
                          
    mediaObserver.observe(video);
  }  
});
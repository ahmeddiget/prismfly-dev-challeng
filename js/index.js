$(document).ready(function () {
  function initSlick() {
    if ($(window).width() < 1024) {
      if (!$('.slider').hasClass('slick-initialized')) {
        $('.slider').slick({
          dots: true,
          infinite: true,
          speed: 500,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          autoplay: false
        });
      }
    } else {
      if ($('.slider').hasClass('slick-initialized')) {
        $('.slider').slick('unslick');
      }
    }
  }

  // Initial check
  initSlick();

  // Re-check on window resize
  $(window).on('resize', function () {
    initSlick();
  });
});
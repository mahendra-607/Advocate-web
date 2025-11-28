$('.first-section').slick({
    slidesToShow:1,
    slidesToScroll:1,
    infinite:true,
    touchMove:false,
    autoplay:true,
    useTransform: false,
    prevArrow: '<button class="slide-arrow prev-arrow"><i class="fa-solid fa-arrow-left-long"></i></button>',
    nextArrow: '<button class="slide-arrow next-arrow"><i class="fa-solid fa-arrow-right-long"></i></button>',
    responsive: [
      {
        breakpoint: 768,
        settings: {
          dots: true,
            arrows: false,
        }
      }
    ]
  });
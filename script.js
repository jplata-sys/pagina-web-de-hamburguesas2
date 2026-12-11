/* Son extensiones de librerias */
var swiper = new Swiper(".mySwiper-1", {
  slidesPerView:1,
  spaceBetween: 30,
  loop:true,
  pagination: {
    el:".swiper.pagination",
    clickable: true,
  },
  navigation: {
    nexttl:".swiper-button-next",
    prevtl:".swiper-button-prev",
  }
});
var swiper = new Swiper(".mySwiper-2", {
  slidesPerView:3,
  spaceBetween: 20,
  loop:true,
loopFillGroupwithBlank:true,
  navigation: {
    nextEl:".swiper-button-next",
    prevEl:".swiper-button-prev",
  },
  breakpoints  : {
    0: {
      slidesPerView:1,
    },
    520: {
      slidesPerView: 2,
    },
      950: {
        slidesPerView:3,
    }
  }
});


let tabInputs = document.querySelectorAll(".tabInputs");
tabInputs.forEach(function(input){
    input.addEventListener('change', function() {
let id = input.ariaValueMax;
let thisSwiper=document.getElementById('swiper' + id);
thisSwiper.swiper.update();

})
});
if (win <= 768) {
  swype();
}

let swype = function () {
  document.addEventListener("DOMContentLoaded", function () {
    const swiper = new Swiper(".swiper", {
      threshold: 4,
      touchRatio: 1,

      direction: "horizontal",
      loop: true,

      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },

      breakpoints: {
        768: {
          enabled: false,
        },
      },
      slidesPerView: 3,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  });
};

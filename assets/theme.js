// navigation bar
class navigationBar extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {}
}

customElements.define("navigation-bar", navigationBar);




// swiper js product carosule

class SliderSnippet extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const desktopSlide = Number(this.getAttribute("dextop-slide"));
    const mobileSlide = Number(this.getAttribute("mobile-slide"));
    const threeDots = this.getAttribute("three-dots") === "true";
    const swiperParent = this.querySelector(".swiper");

    new Swiper(swiperParent, {
      slidesPerView: mobileSlide,
      spaceBetween: 20,
      observer: true,
      observeParents: true,
      pagination: threeDots
        ? { el: ".swiper-pagination", clickable: true }
        : false,
      breakpoints: {
        768: { slidesPerView: desktopSlide },
        1024: { slidesPerView: desktopSlide },
      },
    });
  }
}

customElements.define("slider-snippet", SliderSnippet);

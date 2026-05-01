import EmblaCarousel from 'embla-carousel';
import { addDotButtonAndClickHandlers } from './carousel-dots.js';
import { addPrevNextButtonClickHandlers } from './carousel-nav.js';

const SLIDER_OPTIONS = { loop: true };

const sliderRoot = document.querySelector('.slider_component');

if (sliderRoot) {
  const sliderViewport = sliderRoot.querySelector('.slider_mask');
  const btnPrev = sliderRoot.querySelector('.slider_arrow_back');
  const btnNext = sliderRoot.querySelector('.slider_arrow_next');
  const dotsContainer = document.querySelector('.slider_indicator_dots');

  const sliderApi = EmblaCarousel(sliderViewport, SLIDER_OPTIONS);

  addPrevNextButtonClickHandlers(sliderApi, btnPrev, btnNext);
  addDotButtonAndClickHandlers(sliderApi, dotsContainer);
}

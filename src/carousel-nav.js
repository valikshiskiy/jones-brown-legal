const addTogglePrevNextButtonsActive = (emblaApi, prevBtn, nextBtn) => {
  const togglePrevNextButtonsState = () => {
    if (emblaApi.canScrollPrev()) {
      prevBtn.classList.remove('slider_arrow_off');
    } else {
      prevBtn.classList.add('slider_arrow_off');
    }

    if (emblaApi.canScrollNext()) {
      nextBtn.classList.remove('slider_arrow_off');
    } else {
      nextBtn.classList.add('slider_arrow_off');
    }
  };

  togglePrevNextButtonsState();

  emblaApi
    .on('select', togglePrevNextButtonsState)
    .on('reInit', togglePrevNextButtonsState);
};

export const addPrevNextButtonClickHandlers = (emblaApi, prevBtn, nextBtn) => {
  const scrollPrev = () => {
    emblaApi.scrollPrev();
  };
  const scrollNext = () => {
    emblaApi.scrollNext();
  };
  prevBtn.addEventListener('click', scrollPrev, false);
  nextBtn.addEventListener('click', scrollNext, false);

  addTogglePrevNextButtonsActive(emblaApi, prevBtn, nextBtn);
};

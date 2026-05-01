export const addDotButtonAndClickHandlers = (emblaApi, dotsNode) => {
  let dotNodes = [];

  const addDotBtnsWithClickHandlers = () => {
    dotsNode.innerHTML = emblaApi
      .scrollSnapList()
      .map(() => '<button class="slider_dot_btn" type="button"></button>')
      .join('');

    const scrollTo = (index) => {
      emblaApi.scrollTo(index);
    };

    dotNodes = Array.from(dotsNode.querySelectorAll('.slider_dot_btn'));
    dotNodes.forEach((dotNode, index) => {
      dotNode.addEventListener('click', () => scrollTo(index), false);
    });
  };

  const toggleDotButtonsActive = () => {
    const previous = emblaApi.previousScrollSnap();
    const selected = emblaApi.selectedScrollSnap();
    if (dotNodes[previous]) dotNodes[previous].classList.remove('slider_dot_btn_active');
    if (dotNodes[selected]) dotNodes[selected].classList.add('slider_dot_btn_active');
  };

  addDotBtnsWithClickHandlers();
  toggleDotButtonsActive();

  emblaApi
    .on('reInit', addDotBtnsWithClickHandlers)
    .on('reInit', toggleDotButtonsActive)
    .on('select', toggleDotButtonsActive);
};

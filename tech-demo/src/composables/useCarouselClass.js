/**
 * Given a carousel store, returns a function that takes an image index and
 * returns a CSS class name that will position the image at the corresponding
 * position (center, left, or right) in the carousel.
 * 

 * NNOTE:
 * The returned string must be used as-is, as it is a concatenation of the
 * following CSS classes: 'carousel-item', and one of 'center', 'left', or
 * 'right'. This is to ensure that the correct CSS styles are applied to the
 * carousel items. The 'hidden' class is returned for any index that is not one
 * of the above three.
 *
 * @param {Object} carouselStore - The store containing the state of the
 * carousel, including the currently centered image index.
 * @returns {Function} A function that takes an image index and returns the
 * corresponding CSS class name for the carousel item.
 */
export function useCarouselClass(carouselStore) {
  const getClass = (index) => {
    if (index === carouselStore.centerImage) return 'carousel-item center'
    if (index === carouselStore.leftImage) return 'carousel-item left'
    if (index === carouselStore.rightImage) return 'carousel-item right'
    return 'carousel-item hidden'
  }

  return {
    getClass,
  }
}

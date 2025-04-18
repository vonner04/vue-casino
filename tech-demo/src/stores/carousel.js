import { defineStore } from 'pinia'
import gamblerOne from '@/assets/gambler-1.jpg'
import gamblerTwo from '@/assets/gambler-2.jpg'
import gamblerThree from '@/assets/gambler-3.jpg'
import gamblerFour from '@/assets/gambler-4.jpg'

export const useCarouselStore = defineStore('carousel', {
  /**
   * Initializes the state of the carousel store.
   *
   * @property {number} centerImage - The index of the currently centered image in the carousel.
   * @property {Array<string>} images - An array containing the image paths for the carousel.
   */
  state: () => ({
    centerImage: 0,
    images: [gamblerOne, gamblerTwo, gamblerThree, gamblerFour],
  }),
  getters: {
    /**
     * Returns the index of the image to the left of the currently centered image
     * in the carousel.
     *
     * @param {Object} state - The state of the carousel store.
     * @returns {number} The index of the image to the left of the currently centered
     * image in the carousel.
     */
    leftImage(state) {
      return (state.centerImage - 1 + state.images.length) % state.images.length
    },

    /*************  ✨ Windsurf Command ⭐  *************/
    /**
     * Returns the index of the image to the right of the currently centered image
     * in the carousel.
     *
     * @param {Object} state - The state of the carousel store.
     * @returns {number} The index of the image to the right of the currently centered
     * image in the carousel.
     */
    /*******  e7e07a48-8695-453f-9541-9d2a2f92cceb  *******/
    rightImage(state) {
      return (state.centerImage + 1) % state.images.length
    },
  },
  actions: {
    /**
     * Advances the carousel to the next image.
     * Updates the `centerImage` index to point to the next image; right, i.e, clockwise; in the `images` array.
     * Wraps around to the first image if the current image is the last in the array.
     */
    nextImage() {
      this.centerImage = (this.centerImage + 1) % this.images.length
    },

    /**
     * Reverses the carousel to the previous image.
     * Updates the `centerImage` index to point to the previous image; left, i.e., counter-clockwise; in the `images` array.
     * Wraps around to the last image if the current image is the first in the array.
     */
    prevImage() {
      this.centerImage = (this.centerImage - 1 + this.images.length) % this.images.length
    },
  },
})

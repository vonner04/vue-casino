import { defineStore } from 'pinia'
import gamblerOne from '@/assets/gambler-1.jpg'
import gamblerTwo from '@/assets/gambler-2.jpg'
import gamblerThree from '@/assets/gambler-3.jpg'
import gamblerFour from '@/assets/gambler-4.jpg'

export const useCarouselStore = defineStore('carousel', {
  state: () => ({
    centerImage: 0,
    images: [gamblerOne, gamblerTwo, gamblerThree, gamblerFour],
  }),
  getters: {
    leftImage(state) {
      return (state.centerImage - 1 + state.images.length) % state.images.length
    },
    rightImage(state) {
      return (state.centerImage + 1) % state.images.length
    },
  },
  actions: {
    nextImage() {
      this.centerImage = (this.centerImage + 1) % this.images.length
    },
    prevImage() {
      this.centerImage = (this.centerImage - 1 + this.images.length) % this.images.length
    },
    setImage(index) {},
  },
})

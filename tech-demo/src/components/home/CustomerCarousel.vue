<script setup>
import { ref } from 'vue'
import { useCarouselStore } from '@/stores/carousel'
import { useSwipe } from '@/composables/useSwipe'
import { useAutoCarousel } from '@/composables/useAutoCarousel'
import { useCarouselClass } from '@/composables/useCarouselClass'

const carousel = useCarouselStore()

/* trackRef refers to div with class "carousel-track" and is a replacement
 * for document.querySelector() which doesn't work as it returns a null
 * value when mounting the component after navigating to other pages via
 * Vue Router*/
const trackRef = ref(null)

/**
 * Composables section
 */
const { getClass } = useCarouselClass(carousel) //returns a function that takes an image index and returns a CSS class name for styling the carousel
useSwipe(trackRef, carousel.nextImage, carousel.prevImage)
useAutoCarousel(carousel.nextImage, 10000)
</script>

<template>
  <div class="carousel-container">
    <button @click="carousel.prevImage">|</button>
    <div class="carousel-track" ref="trackRef">
      <img
        v-for="(img, index) in carousel.images"
        :key="index"
        :src="img"
        :class="getClass(index)"
        alt="carousel"
      />
    </div>
    <button @click="carousel.nextImage">|</button>
  </div>
</template>

<style scoped>
img {
  width: 80%;
  height: auto;
  border-radius: 3rem;
}

.carousel-container {
  width: 100%;
  height: 100%;
  max-width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  user-select: none;
}

button {
  all: unset;
  height: 100%;
  cursor: pointer;
  font-size: 10rem;
  color: var(--color-text-logo);
  z-index: 999;
  user-select: none;
  display: block;
}

button:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.carousel-track {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 600px;
  height: 400px;
  margin-top: 1rem;
  margin-bottom: 1rem;
}

.carousel-item {
  position: absolute;
  transition:
    transform 0.5s ease-in-out,
    opacity 0.25s ease-in-out;
  opacity: 0.2;
}

/* Middle image - looks closest */
.carousel-item.center {
  transform: scale(1.1);
  opacity: 1;
  z-index: 2;
}

/* Right image - push back with  clockwise rotate */
.carousel-item.right {
  transform: translateX(30%) rotateY(-20deg) scale(0.9);
  z-index: 1;
}

/* Left image - push back with clockwise rotate */
.carousel-item.left {
  transform: translateX(-30%) rotateY(-20deg) scale(0.9);
  z-index: 1;
}

.carousel-item.hidden {
  display: none;
}

/* Removes buttons on smaller screens and reduces image size */
@media (max-width: 1366px) {
  img {
    width: 90%;
    height: auto;
    border-radius: 2rem;
  }

  button {
    opacity: 0;
    pointer-events: none;
    display: none;
  }

  .carousel-track {
    margin: 0;
  }
}
</style>

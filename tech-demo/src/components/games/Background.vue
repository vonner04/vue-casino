<script setup>
import { useCarouselStore } from '@/stores/carousel'
import { useAutoCarousel } from '@/composables/useAutoCarousel'
import { useCarouselClass } from '@/composables/useCarouselClass'

const carousel = useCarouselStore()

/**
 * Composables section
 */
const { getClass } = useCarouselClass(carousel) //returns a function that takes an image index and returns a CSS class name for styling the carousel.
useAutoCarousel(carousel.nextImage, 10000)
</script>

<template>
  <div class="carousel">
    <div class="carousel-track">
      <img
        v-for="(img, index) in carousel.images"
        :key="index"
        :src="img"
        :class="getClass(index)"
        alt="carousel"
      />
    </div>
  </div>
</template>

<style scoped>
img {
  width: 70%;
  height: auto;
}

.carousel {
  width: 100%;
  height: 100%;
  max-width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  user-select: none;
  opacity: 0.2;
}

.carousel-track {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 800px;
  margin-top: 1rem;
  margin-bottom: 1rem;
}

.carousel-item {
  position: absolute;
  transition:
    transform 0.5s ease-in-out,
    opacity 0.25s ease-in-out;
  opacity: 0.4;
}

/* Middle image*/
.carousel-item.center {
  opacity: 1;
  z-index: 2;
}

.carousel-item.right {
  transform: translateX(30%) rotateY(-20deg);
  z-index: 1;
}

.carousel-item.left {
  transform: translateX(-30%) rotateY(-20deg);
  z-index: 1;
}

.carousel-item.hidden {
  display: none;
}

/** Converts the carousel from horizontal to vertical on smaller screens. */
@media (max-width: 1366px) {
  .carousel-track {
    flex-direction: column;
  }

  .carousel-item.left {
    transform: translateY(-30%) rotateX(-20deg);
  }

  .carousel-item.right {
    transform: translateY(30%) rotateX(-20deg);
  }

  img {
    width: auto;
    height: 70%;
  }
}
</style>

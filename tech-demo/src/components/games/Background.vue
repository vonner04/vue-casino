<script setup>
import { ref } from 'vue'
import { useCarouselStore } from '@/stores/carousel'
import { useAutoCarousel } from '@/composables/useAutoCarousel'
import { useCarouselClass } from '@/composables/useCarouselClass'

const carousel = useCarouselStore()
const trackRef = ref(null)

const { getClass } = useCarouselClass(carousel)

// Composables section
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
  overflow: hidden;
  user-select: none;
  border: 2px none var(--color-text-logo);
  opacity: 0.2;
}

button {
  all: unset;
  height: 100%;
  cursor: pointer;
  font-size: 10rem;
  color: var(--color-text-logo);
  z-index: 999;
  user-select: none;
}

button:hover {
  background-color: rgba(255, 255, 255, 0.05);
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

/* Middle image - looks closest */
.carousel-item.center {
  opacity: 1;
  z-index: 2;
}

/* Right image - push back with  clockwise rotate */
.carousel-item.right {
  transform: translateX(30%) rotateY(-20deg);
  z-index: 1;
}

/* Right image - push back with clockwise rotate */
.carousel-item.left {
  transform: translateX(-30%) rotateY(-20deg);
  z-index: 1;
}

.carousel-item.hidden {
  display: none;
}

@media (max-width: 1366px) {
  .carousel-track {
    flex-direction: column;
    height: 600px; /* optional: reduce height */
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

<script setup>
import { ref, computed } from 'vue'
import gamblerOne from '@/assets/gambler-1.jpg'
import gamblerTwo from '@/assets/gambler-2.jpg'
import gamblerThree from '@/assets/gambler-3.jpg'
const images = [gamblerTwo, gamblerOne, gamblerThree]

//Track the center image
const currentImage = ref(1)

//Get Carousel Classes based on currentImage
const getClass = (index) => {
  if (index === currentImage.value) {
    return 'carousel-item center'
  }
  if (index === currentImage.value - 1) {
    return 'carousel-item left'
  }
  if (index === currentImage.value + 1) {
    return 'carousel-item right'
  }
}
</script>

<template>
  <div class="carousel">
    <div class="carousel-track">
      <div class="carousel-track">
        <img v-for="(img, index) in images" :key="index" :src="img" :class="getClass(index)" />
      </div>
    </div>
  </div>
</template>

<style scoped>
img {
  width: 60%;
  height: 90%;
  border-radius: 5rem;
}

.carousel {
  width: 100%;
  display: flex;
  justify-content: center;
}

.carousel-track {
  display: flex;
  justify-content: center;
  align-items: center;
}

.carousel-item {
  transition:
    transform 0.5s ease,
    opacity 0.5s ease;
  opacity: 0.6;
}

/* Middle image - looks closest */
.carousel-item.center {
  transform: scale(1.1);
  opacity: 1;
  z-index: 2;
}

/* Right image - push back with rotate */
.carousel-item.right {
  transform: translateX(-60%) rotateY(-20deg) scale(0.9);
  z-index: 1;
}

/* Right image - push back with rotate */
.carousel-item.left {
  transform: translateX(60%) rotateY(-20deg) scale(0.9);
  z-index: 1;
}
</style>

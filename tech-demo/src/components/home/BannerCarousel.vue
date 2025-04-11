<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gamblerOne from '@/assets/gambler-1.jpg'
import gamblerTwo from '@/assets/gambler-2.jpg'
import gamblerThree from '@/assets/gambler-3.jpg'

const images = [gamblerOne, gamblerTwo, gamblerThree]
const centerImage = ref(0)

// Assign classes based on current centerImage
const getClass = (index) => {
  const total = images.length
  const left = (centerImage.value - 1 + total) % total
  const right = (centerImage.value + 1) % total

  if (index === centerImage.value) return 'carousel-item center'
  if (index === left) return 'carousel-item left'
  if (index === right) return 'carousel-item right'
}

// Auto-rotate for 10s
let intervalId
onMounted(() => {
  intervalId = setInterval(() => {
    centerImage.value = (centerImage.value + 1) % images.length
  }, 10000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})
</script>

<template>
  <div class="carousel">
    <div class="carousel-track">
      <img
        v-for="(img, index) in images"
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
  width: 80%;
  height: auto;
  border-radius: 3rem;
}

.carousel {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.carousel-track {
  position: relative;
  width: 600px;
  height: 400px; /* Or whatever matches your image */
}

.carousel-item {
  position: absolute;
  transition:
    transform 1s ease-in-out,
    opacity 1s ease-in-out;
  opacity: 0.2;
}

/* Middle image - looks closest */
.carousel-item.center {
  transform: scale(1.1);
  opacity: 1;
  z-index: 2;
}

/* Right image - push back with rotate */
.carousel-item.right {
  transform: translateX(30%) rotateY(-20deg) scale(0.9);
  z-index: 1;
}

/* Right image - push back with rotate */
.carousel-item.left {
  transform: translateX(-30%) rotateY(-20deg) scale(0.9);
  z-index: 1;
}

@media (max-width: 1366px) {
  /* Center image - looks closest */
  .carousel-item {
    left: 0;
    right: 0;
    margin: 0 auto;
  }
}

@media (max-width: 750px) {
  img {
    width: 50%;
    height: auto;
    border-radius: 2rem;
    overflow: hidden;
  }
}
</style>

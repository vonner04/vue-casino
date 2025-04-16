<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useCarouselStore } from '@/stores/carousel'

const carousel = useCarouselStore()
const trackRef = ref(null)

const getClass = (index) => {
  if (index === carousel.centerImage) return 'carousel-item center'
  if (index === carousel.leftImage) return 'carousel-item left'
  if (index === carousel.rightImage) return 'carousel-item right'
  return 'carousel-item hidden'
}

let touchStartX = 0
let touchEndX = 0

const handleTouchStart = (e) => {
  touchStartX = e.changedTouches[0].clientX
}

const handleTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].clientX
  handleSwipe()
}

const handleSwipe = () => {
  const threshold = 50
  const deltaX = touchEndX - touchStartX
  if (Math.abs(deltaX) > threshold) {
    if (deltaX < 0) {
      carousel.nextImage()
    } else {
      carousel.prevImage()
    }
  }
}

let intervalId
onMounted(() => {
  if (trackRef.value) {
    trackRef.value.addEventListener('touchstart', handleTouchStart)
    trackRef.value.addEventListener('touchend', handleTouchEnd)
  }
  intervalId = setInterval(() => {
    carousel.nextImage()
  }, 10000)
})

onUnmounted(() => {
  if (trackRef.value) {
    trackRef.value.removeEventListener('touchstart', handleTouchStart)
    trackRef.value.removeEventListener('touchend', handleTouchEnd)
  }
  clearInterval(intervalId)
})
</script>

<template>
  <div class="carousel">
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

/* Right image - push back with clockwise rotate */
.carousel-item.left {
  transform: translateX(-30%) rotateY(-20deg) scale(0.9);
  z-index: 1;
}

.carousel-item.hidden {
  display: none;
}

@media (max-width: 1366x) {
  img {
    width: 100%;
    height: auto;
    border-radius: 2rem;
    overflow: hidden;
  }

  button {
    opacity: 0;
    pointer-events: none;
    cursor: not-allowed;
  }

  .carousel-track {
    margin: 0;
  }
}
</style>

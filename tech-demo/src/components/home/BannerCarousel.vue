<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gamblerOne from '@/assets/gambler-1.jpg'
import gamblerTwo from '@/assets/gambler-2.jpg'
import gamblerThree from '@/assets/gambler-3.jpg'

const images = [gamblerOne, gamblerTwo, gamblerThree]
const trackRef = ref(null)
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

// Methods to change centerImage
const nextImage = () => {
  centerImage.value = (centerImage.value + 1) % images.length
}

const prevImage = () => {
  centerImage.value = (centerImage.value - 1 + images.length) % images.length
  console.log('click')
}

//Functions to enable swipe rotating of images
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
  const threshiold = 50 //minimum distance to trigger swipe
  const deltaX = touchEndX - touchStartX
  console.log('deltaX: ' + deltaX)
  if (Math.abs(deltaX) > threshiold) {
    if (deltaX < 0) {
      nextImage()
    } else {
      prevImage()
    }
  }
}

let intervalId
onMounted(() => {
  //Enable swipe
  if (trackRef.value) {
    trackRef.value.addEventListener('touchstart', handleTouchStart)
    trackRef.value.addEventListener('touchend', handleTouchEnd)
    console.log(trackRef.value)
  }

  // Auto-clockwise-rotate for 10s
  intervalId = setInterval(() => {
    centerImage.value = (centerImage.value + 1) % images.length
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
    <button @click="prevImage">|</button>
    <div class="carousel-track" ref="trackRef">
      <img
        v-for="(img, index) in images"
        :key="index"
        :src="img"
        :class="getClass(index)"
        alt="carousel"
      />
    </div>
    <button @click="nextImage">|</button>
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

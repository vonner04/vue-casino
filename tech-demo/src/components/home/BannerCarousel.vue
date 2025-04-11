<script setup>
import { ref, computed, onMounted } from 'vue'
import gamblerOne from '@/assets/gambler-1.jpg'
import gamblerTwo from '@/assets/gambler-2.jpg'
import gamblerThree from '@/assets/gambler-3.jpg'
const images = [gamblerTwo, gamblerOne, gamblerThree]

//Track the center image to apply CSS classes based on position
const centerImage = ref(1)

const getCarouselImages = computed(() => {
  const total = images.length
  const left = (centerImage.value - 1 + total) % total
  const center = centerImage.value
  const right = (centerImage.value + 1) % total

  return [
    { src: images[left], class: 'carousel-item left' },
    { src: images[center], class: 'carousel-item center' },
    { src: images[right], class: 'carousel-item right' },
  ]
})

onMounted(() => {
  setInterval(() => {
    centerImage.value = (centerImage.value + 1) % images.length
  }, 5000)
})
</script>

<template>
  <div class="carousel">
    <div class="carousel-track">
      <div class="carousel-track">
        <img
          v-for="(item, index) in getCarouselImages"
          :key="index"
          :src="item.src"
          :class="item.class"
        />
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
    transform 1s ease-in-out,
    opacity 1s ease-in-out;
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

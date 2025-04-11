<script setup>
import BannerCarousel from './BannerCarousel.vue'
</script>

<template>
  <div class="container-slideshow">
    <div class="container-text-hero">
      <h1 class="text-hero-main">Feeling Lucky?</h1>
      <p class="text-hero-sub">
        Step into Lucky Fortune and test your fate in our thrilling games. Spin, bet, win!
      </p>
    </div>
    <BannerCarousel />
  </div>
</template>

<style scoped>
.container-slideshow {
  display: grid;
  grid-template-columns: 1fr 1fr; /* text on left, image on right */
}

.container-text-hero {
  margin-top: 2rem;
  margin-bottom: 2rem;
}

.text-hero-main,
.text-hero-sub {
  margin-left: 2rem;
}

.text-hero-main {
  font-size: clamp(2.5rem, 10vw, 4rem);
}

.text-hero-sub {
  font-size: clamp(1.25rem, 5vw, 1rem);
}

h1 {
  color: var(--color-text-link);
  font-size: 2.6rem;
  white-space: nowrap;
}

@media (max-width: 1366px) {
  .container-slideshow {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5rem;
  }

  .container-text-hero {
    margin-top: 0;
    margin-bottom: 0;
  }

  .text-hero-main {
    font-size: 2.5rem;
  }

  .text-hero-sub {
    font-size: 1.25rem;
  }
}
</style>

<script setup>
import CustomersView from '@/components/home/CustomerCarousel.vue'
import PlayPrompt from '@/components/home/ButtonPlay.vue'
</script>

<template>
  <div class="container-slideshow">
    <div class="container-text-hero">
      <h1 class="text-hero-main">Feeling Lucky?</h1>
      <div class="container-text-hero-subsection">
        <p class="text-hero-sub">
          Step into Lucky Fortune and test your fate in our thrilling games. Spin, bet, win!
        </p>
        <PlayPrompt />
      </div>
    </div>
    <CustomersView />
  </div>
</template>

<style scoped>
.container-slideshow {
  display: grid;
  grid-template-columns: 1fr 1fr; /* text on left, image on right */
}

.container-text-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  margin-top: 2rem;
  margin-bottom: 2rem;
  margin-left: 4rem;
  margin-right: 4rem;
}

.container-text-hero-subsection {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 3rem;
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

/** Elements are stacked vertically and centered horizontally for smaller screens */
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

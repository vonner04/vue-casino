<script setup></script>

<template>
  <div class="container-slideshow">
    <div class="container-text-hero">
      <h1 class="text-hero-main">Feeling Lucky?</h1>
      <p class="text-hero-sub">
        Step into Lucky Fortune and test your fate in our thrilling games. Spin, bet, win!
      </p>
    </div>
    <div class="carousel">
      <div class="carousel-track">
        <img src="@/assets/gambler.jpg" class="carousel-item left" />
        <img src="@/assets/gambler.jpg" class="carousel-item center" />
        <img src="@/assets/gambler.jpg" class="carousel-item right" />
      </div>
    </div>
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

h1 {
  color: var(--color-text-link);
  font-size: 2.6rem;
  white-space: nowrap;
}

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

@media (max-width: 930px) {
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

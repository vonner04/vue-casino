<script setup>
import Logo from '@/components/Logo.vue'
import HeroBanner from '@/components/home/HeroBanner.vue'
</script>

<template>
  <div class="container-hero">
    <Logo class="logo" />
    <HeroBanner />
  </div>
  <div class="greetings">
    <h3>
      This app was made with
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>
  </div>
</template>

<style scoped>
.container-hero {
  height: 92%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(
    to bottom,
    var(--color-background),
    var(--color-secondary-background)
  );
  overflow: hidden;
}

.logo {
  margin-bottom: 2rem;
  align-self: center;
}

a {
  color: var(--color-text-link);
}

h3 {
  font-size: 1.2rem;
  margin: 0;
}

.greetings {
  justify-self: center;
  align-self: center;
  margin-top: 1.2rem;
}

@media (max-width: 1366px) {
  .container-hero {
    height: 100%;
  }

  .greetings {
    margin-top: 0;
    padding-bottom: 1rem;
    padding-top: 1rem;
  }
}
</style>

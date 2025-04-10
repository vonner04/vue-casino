<script setup>
import Logo from './Logo.vue'
</script>

<template>
  <div class="container-hero">
    <Logo />
    <p>
      Feeling Lucky? Step into Lucky Fortune and test your fate in our thrilling games. Spin, bet,
      win!
    </p>
  </div>
  <div class="greetings">
    <h3>
      Welcome
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>
  </div>
</template>

<style scoped>
.container-hero {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}

a {
  color: hsl(160, 100%, 37%);
}

h3 {
  font-size: 1.2rem;
}

.greetings h3 {
  text-align: center;
}
</style>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="wrapper">
    <header>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/plinko">Plinko</RouterLink>
      </nav>
    </header>
    <RouterView />
  </div>

  <header>
    <div class="wrapper"></div>
  </header>
</template>

<style scoped>
.logo {
  overflow: hidden;
}

.wrapper {
  height: 100%;
  width: 100%;
}

header {
  display: flex;
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  display: flex;
  width: 100%;
  font-size: 1.5rem;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text-active-nav);
}

nav a:hover {
  background-color: var(--color-background);
  color: var(--color-text);
}

nav a {
  display: inline-block;
  padding: 0 1rem;
}
</style>

<script setup></script>

<template>
  <header>
    <p class="nav-logo">LF</p>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/plinko">Plinko</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2rem;
  margin-bottom: 2rem;
}

nav {
  display: flex;
  width: 100%;
  font-size: 1.5rem;
  text-align: center;
  align-items: center;
  margin-left: 0.5rem;
}

.nav-logo {
  color: var(--color-text-logo);
  padding-right: 1rem;
  font-size: 2rem;
  border-right: 2px solid var(--color-text-logo);
}

nav a {
  display: inline-block;
  padding: 0 1rem;
}

nav a.router-link-exact-active {
  color: var(--color-text-active-nav);
}

nav a:hover {
  background-color: var(--color-background-nav-hover);
  color: var(--color-text);
}
</style>

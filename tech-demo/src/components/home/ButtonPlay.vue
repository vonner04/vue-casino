<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink to="/games" custom v-slot="{ navigate }">
    <div class="container-button-play">
      <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
      <p @click="navigate">Play Now</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.container-button-play {
  align-self: end;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-button);
  color: var(--color-button-text);
  border-radius: 0.5rem;
  padding: 0.2rem 1.5rem;
  padding-left: 0.15rem;
  cursor: pointer;
  user-select: none;
}

.icon {
  width: auto;
  height: 2.5rem;
}

p {
  cursor: pointer;
  font-size: 1.2rem;
  font-weight: 700;
}

.container-button-play:hover {
  color: var(--color-text-logo-hover);
}

/** Elements are stacked vertically and centered horizontally for smaller screens */
@media (max-width: 1366px) {
  .container-button-play {
    align-self: center;
    width: 60%;
    height: 100%;
  }

  .icon {
    width: auto;
    height: 3rem;
  }
}
</style>

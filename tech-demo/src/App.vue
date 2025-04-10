<script setup>
import { RouterLink, RouterView } from 'vue-router'
import NavBar from '@/components/nav/NavBar.vue'
</script>

<template>
  <div class="wrapper">
    <NavBar />
    <RouterView />
  </div>
</template>

<style scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
}
</style>

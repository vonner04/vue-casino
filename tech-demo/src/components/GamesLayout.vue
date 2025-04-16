<script setup>
import GamesWIP from '@/components/games/GamesWIP.vue'
import Background from '@/components/games/Background.vue'
</script>

<template>
  <div class="games-view">
    <Background />
    <div class="overlay-content">
      <GamesWIP />
    </div>
  </div>
</template>

<style scoped>
.games-view {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.overlay-content {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
}
</style>

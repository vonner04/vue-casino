<template>
  <div class="title-container">
    <p class="title-home-big">L U C K Y</p>
    <p class="title-home-small">F O R T U N E</p>
  </div>
</template>

<style scoped>
.title-container {
  display: inline-block;
  position: relative;
  text-align: center;
  font-family: 'Times New Roman', Times, serif;
}

.title-home-big {
  color: var(--color-text-logo);
  font-size: clamp(3rem, 10vw, 5rem); /* scales based on screen width */
  font-weight: 500;
  white-space: nowrap;
  opacity: 0.5;
}
.title-home-small {
  font-size: clamp(1.5rem, 5vw, 2.4rem); /* responsive and smaller than LUCKY */
  width: fit-content;
  height: 30%;
  background-color: var(--color-background);
  color: var(--color-text-logo);
  /*Position word center of lucky*/
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  /*Letters all in one line */
  white-space: nowrap;
  /* Center content inside background-box */
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>

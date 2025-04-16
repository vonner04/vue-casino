<template>
  <div class="wip-container">
    <h1 class="title">Games Coming Soon!</h1>
    <p class="subtitle">Hang tight and view our happy customers while we build something fun</p>
    <div class="dots-loader"><span></span><span></span><span></span></div>
  </div>
</template>

<style scoped>
.wip-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80vh;
  padding: 2rem;
  text-align: center;
  background: transparent;
  color: var(--color-text, white);
}

.title {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--color-text-logo, #ffd500);
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  color: var(--color-text-link, #00bd7e);
}

.dots-loader {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.dots-loader span {
  width: 0.8rem;
  height: 0.8rem;
  background-color: var(--color-text-link, #00bd7e);
  border-radius: 50%;
  animation: bounce 1.2s infinite ease-in-out;
}

.dots-loader span:nth-child(2) {
  animation-delay: 0.2s;
}
.dots-loader span:nth-child(3) {
  animation-delay: 0.4s;
}

/* define bounce animation */
@keyframes bounce {
  0%,
  80%,
  100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  40% {
    transform: scale(1.2);
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .title {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .dots-loader span {
    width: 0.6rem;
    height: 0.6rem;
  }
}
</style>

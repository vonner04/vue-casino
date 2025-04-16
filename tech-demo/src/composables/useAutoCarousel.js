import { onMounted, onUnmounted } from 'vue'

/**
 * Automatically advance a carousel every intervalMs milliseconds.
 * The spin function is a callback that should perform a single spin move on the carousel.
 * @param {function} spin - called every intervalMs milliseconds to advance the carousel
 * @param {number} [intervalMs=10000] - milliseconds to wait between each carousel spin
 */
export function useAutoCarousel(spin, intervalMs = 10000) {
  let intervalId

  onMounted(() => {
    intervalId = setInterval(() => {
      spin()
    }, intervalMs)
  })

  onUnmounted(() => {
    clearInterval(intervalId)
  })
}

import { onMounted, onUnmounted } from 'vue'

/**
 * Attaches swipe event listeners to a given element reference to detect left and right swipe actions.
 *
 * @param {Ref} elRef - The reference to the DOM element to which swipe listeners are attached.
 * @param {Function} onSwipeLeft - Callback function to invoke when a left swipe is detected.
 * @param {Function} onSwipeRight - Callback function to invoke when a right swipe is detected.
 * @param {number} [threshold=50] - The minimum distance (in pixels) required to trigger a swipe.
 */

export function useSwipe(elRef, onSwipeLeft, onSwipeRight, threshold = 50) {
  let touchStartX = 0
  let touchEndX = 0

  const handleTouchStart = (e) => {
    touchStartX = e.changedTouches[0].clientX
  }

  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].clientX
    const deltaX = touchEndX - touchStartX
    if (Math.abs(deltaX) > threshold) {
      deltaX < 0 ? onSwipeLeft() : onSwipeRight()
    }
  }

  onMounted(() => {
    if (elRef.value) {
      elRef.value.addEventListener('touchstart', handleTouchStart)
      elRef.value.addEventListener('touchend', handleTouchEnd)
    }
  })

  onUnmounted(() => {
    if (elRef.value) {
      elRef.value.removeEventListener('touchstart', handleTouchStart)
      elRef.value.removeEventListener('touchend', handleTouchEnd)
    }
  })
}

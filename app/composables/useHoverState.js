import { ref } from 'vue'

export const useHoverState = () => {
  const isHovering = ref(false)

  const onMouseEnter = () => {
    isHovering.value = true
  }

  const onMouseLeave = () => {
    isHovering.value = false
  }

  return {
    isHovering,
    onMouseEnter,
    onMouseLeave
  }
}

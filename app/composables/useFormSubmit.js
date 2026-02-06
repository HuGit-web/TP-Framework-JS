import { ref } from 'vue'

export const useFormSubmit = () => {
  const success = ref(false)
  const isSubmitting = ref(false)

  const resetSuccess = (delay = 3000) => {
    setTimeout(() => {
      success.value = false
    }, delay)
  }

  const handleSuccess = (delay = 500, successDuration = 3000) => {
    isSubmitting.value = true
    setTimeout(() => {
      success.value = true
      isSubmitting.value = false
      resetSuccess(successDuration)
    }, delay)
  }

  return {
    success,
    isSubmitting,
    handleSuccess,
    resetSuccess
  }
}

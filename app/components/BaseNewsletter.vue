<template>
  <form class="newsletter" @submit="onSubmit">
    <div>
      <label for="newsletter-email">Email</label>
      <input
        id="newsletter-email"
        v-model="email"
        type="email"
        placeholder="name@example.com"
        :class="{ 'input-error': errors.email }"
      />
      <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
    </div>

    <div class="newsletter-row">
      <div>
        <label for="newsletter-topic">Topic</label>
        <select
          id="newsletter-topic"
          v-model="topic"
          :class="{ 'input-error': errors.topic }"
        >
          <option value="">Choose a topic</option>
          <option value="web">Web</option>
          <option value="design">Design</option>
          <option value="gaming">Gaming</option>
        </select>
        <span v-if="errors.topic" class="error-text">{{ errors.topic }}</span>
      </div>
      <div>
        <label for="newsletter-frequency">Frequency</label>
        <select
          id="newsletter-frequency"
          v-model="frequency"
          :class="{ 'input-error': errors.frequency }"
        >
          <option value="">Select frequency</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <span v-if="errors.frequency" class="error-text">{{ errors.frequency }}</span>
      </div>
    </div>

    <button class="btn" type="submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Subscribing...' : 'Subscribe' }}
    </button>

    <p v-if="success" class="success-text">Thanks for subscribing!</p>
  </form>
</template>

<script setup>
import { useForm } from 'vee-validate'
import { useFormSubmit } from '~/composables/useFormSubmit'

const validationSchema = {
  email: (value) => {
    if (!value) return 'Email is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email'
    return true
  },
  topic: (value) => {
    if (!value) return 'Choose a topic'
    return true
  },
  frequency: (value) => {
    if (!value) return 'Select a frequency'
    return true
  }
}

const { errors, handleSubmit, defineField } = useForm({ validationSchema })
const [email] = defineField('email')
const [topic] = defineField('topic')
const [frequency] = defineField('frequency')

const { success, isSubmitting, handleSuccess } = useFormSubmit()

const onSubmit = handleSubmit(() => {
  handleSuccess(400, 2500)
})
</script>

<style scoped lang="scss">
.newsletter {
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
}

.newsletter-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
</style>

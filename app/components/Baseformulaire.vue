<template>
  <form @submit="onSubmit">
    <div>
      <label for="name">Name</label>
      <input id="name" v-model="name" :class="{ 'input-error': errors.name }" placeholder="Your name" />
      <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
    </div>
    <div>
      <label for="email">Email</label>
      <input id="email" v-model="email" type="email" :class="{ 'input-error': errors.email }" placeholder="name@example.com" />
      <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
    </div>
    <div>
      <label for="message">Message</label>
      <textarea id="message" v-model="message" rows="4" :class="{ 'input-error': errors.message }" placeholder="Tell me about your project"></textarea>
      <span v-if="errors.message" class="error-text">{{ errors.message }}</span>
    </div>
    <button class="btn" type="submit" :disabled="isSubmitting">{{ isSubmitting ? 'Sending...' : 'Send' }}</button>
    <p v-if="success" class="success-text">Message sent!</p>
  </form>
</template>

<script setup>
import { useForm } from 'vee-validate'
import { useFormSubmit } from '~/composables/useFormSubmit'

const validationSchema = {
  name: (value) => {
    if (!value) return 'This field is required'
    if (value.length < 2) return 'Minimum 2 characters'
    return true
  },
  email: (value) => {
    if (!value) return 'This field is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email'
    return true
  },
  message: (value) => {
    if (!value) return 'This field is required'
    if (value.length < 10) return 'Minimum 10 characters'
    return true
  }
}

const { errors, handleSubmit, defineField } = useForm({ validationSchema })
const [name] = defineField('name')
const [email] = defineField('email')
const [message] = defineField('message')

const { success, isSubmitting, handleSuccess } = useFormSubmit()

const onSubmit = handleSubmit((values) => {
  handleSuccess(500, 3000)
  setTimeout(() => {
    window.location.href = `mailto:etudiant.hbp@proton.me?subject=Message from ${values.name}&body=${values.message}%0D%0A%0D%0AFrom: ${values.email}`
  }, 500)
})
</script>

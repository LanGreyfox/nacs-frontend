<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { fetchStatus, HttpError } from '@/api/backend'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const username = ref('')
const password = ref('')
const error = ref<string | null>(null)
const submitting = ref(false)

async function onSubmit() {
  error.value = null
  submitting.value = true
  try {
    await fetchStatus({ username: username.value, password: password.value })
  } catch (e) {
    error.value =
      e instanceof HttpError && e.status === 401 ? 'Invalid credentials' : 'Backend unreachable'
    return
  } finally {
    submitting.value = false
  }
  auth.login(username.value, password.value)
  await router.push({ name: 'home' })
}
</script>

<template>
  <main class="login">
    <form class="login-form card" @submit.prevent="onSubmit">
      <img class="login-logo" src="/icon.svg" alt="" width="64" height="64" />
      <div class="login-heading">
        <h1>Login</h1>
        <p class="login-subtitle">Sign in to manage your NACS node</p>
      </div>
      <label class="login-field">
        Username
        <input
          v-model="username"
          class="text-input"
          name="username"
          type="text"
          autocomplete="username"
          required
        />
      </label>
      <label class="login-field">
        Password
        <input
          v-model="password"
          class="text-input"
          name="password"
          type="password"
          autocomplete="current-password"
          required
        />
      </label>
      <p v-if="error" class="alert-error" role="alert">{{ error }}</p>
      <button type="submit" class="btn-primary" :disabled="submitting">Log in</button>
    </form>
  </main>
</template>

<style scoped>
.login {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 22rem;
}

.login-logo {
  align-self: center;
  border-radius: 0.75rem;
  box-shadow: 0 0 28px rgba(112, 222, 219, 0.25);
}

.login-heading {
  text-align: center;
}

.login-heading h1 {
  color: var(--nacs-text);
  font-size: 1.75rem;
  font-weight: 600;
}

.login-subtitle {
  margin-top: 0.25rem;
  color: var(--nacs-text-muted);
  font-size: 0.875rem;
}

.login-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  color: var(--nacs-text-muted);
  font-size: 0.875rem;
}

.btn-primary {
  margin-top: 0.25rem;
}
</style>

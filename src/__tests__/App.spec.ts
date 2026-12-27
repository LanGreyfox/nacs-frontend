import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import App from '@/App.vue'
import { useAuthStore } from '@/stores/auth'

const mocks = vi.hoisted(() => ({
  push: vi.fn<(to: unknown) => Promise<void>>(),
}))

vi.mock('vue-router', async () => {
  const { defineComponent, h } = await import('vue')
  return {
    useRouter: () => ({ push: mocks.push }),
    RouterLink: defineComponent({ name: 'RouterLink', render: () => h('a') }),
    RouterView: defineComponent({ name: 'RouterView', render: () => h('div') }),
  }
})

describe('App', () => {
  beforeEach(() => {
    sessionStorage.clear()
    setActivePinia(createPinia())
    mocks.push.mockReset()
    mocks.push.mockResolvedValue()
  })

  it('hides the app header when unauthenticated', () => {
    const wrapper = mount(App)

    expect(wrapper.find('.app-header').exists()).toBe(false)
  })

  it('shows the username and logs out to the login view', async () => {
    const auth = useAuthStore()
    auth.login('alice', 'secret')

    const wrapper = mount(App)
    expect(wrapper.find('.session-user').text()).toBe('alice')

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(auth.isAuthenticated).toBe(false)
    expect(mocks.push).toHaveBeenCalledWith({ name: 'login' })
  })
})

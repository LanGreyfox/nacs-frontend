import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'

import type { FilesData, PeersData, StatusData } from '@/api/backend'
import type { HealthData } from '@/api/health'
import FilesInfo from '@/components/FilesInfo.vue'
import HealthInfo from '@/components/HealthInfo.vue'
import PeersInfo from '@/components/PeersInfo.vue'
import StatusInfo from '@/components/StatusInfo.vue'
import { useFiles } from '@/composables/useFiles'
import { useHealth } from '@/composables/useHealth'
import { usePeers } from '@/composables/usePeers'
import { useStatus } from '@/composables/useStatus'
import { useAuthStore } from '@/stores/auth'
import HomeView from '@/views/HomeView.vue'

vi.mock('@/composables/useFiles', () => ({
  useFiles: vi.fn<typeof useFiles>(),
}))
vi.mock('@/composables/useHealth', () => ({
  useHealth: vi.fn<typeof useHealth>(),
}))
vi.mock('@/composables/usePeers', () => ({
  usePeers: vi.fn<typeof usePeers>(),
}))
vi.mock('@/composables/useStatus', () => ({
  useStatus: vi.fn<typeof useStatus>(),
}))

const healthFixture: HealthData = { status: 'ok', version: '1.2.3', uptime_seconds: 42 }
const statusFixture: StatusData = {
  sync: { is_active: false, current_transfer: null, queue_length: 0 },
  peers_connected: 2,
}
const peersFixture: PeersData = {
  peers: [{ peer_id: 'peer-1' }],
  pagination: { limit: 100, offset: 0, total: 1, has_more: false },
}

const filesFixture: FilesData = {
  resources: [],
  tombstones: [],
  pagination: { limit: 100, offset: 0, total: 0, has_more: false },
}

function mountHomeView() {
  const pinia = createPinia()
  setActivePinia(pinia)
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: HomeView },
      { path: '/login', name: 'login', component: { render: () => null } },
    ],
  })

  const wrapper = mount(HomeView, { global: { plugins: [pinia, router] } })

  return { wrapper, router }
}

function mockComposables(
  health: HealthData | null,
  status: StatusData | null,
  peers: PeersData | null,
  files: FilesData | null = null,
) {
  vi.mocked(useFiles).mockReturnValue({
    files: ref<FilesData | null>(files),
    loadMore: vi.fn<() => Promise<void>>(),
  })
  vi.mocked(useHealth).mockReturnValue({ health: ref<HealthData | null>(health) })
  vi.mocked(useStatus).mockReturnValue({ status: ref<StatusData | null>(status) })
  vi.mocked(usePeers).mockReturnValue({ peers: ref<PeersData | null>(peers) })
}

describe('HomeView', () => {
  it('passes the polled health data to HealthInfo', () => {
    mockComposables(healthFixture, statusFixture, peersFixture)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(HealthInfo).props('health')).toEqual(healthFixture)
  })

  it('passes null to HealthInfo while no data is available', () => {
    mockComposables(null, null, null)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(HealthInfo).props('health')).toBeNull()
  })

  it('passes the polled status data to StatusInfo', () => {
    mockComposables(healthFixture, statusFixture, peersFixture)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(StatusInfo).props('status')).toEqual(statusFixture)
  })

  it('passes null to StatusInfo while no data is available', () => {
    mockComposables(null, null, null)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(StatusInfo).props('status')).toBeNull()
  })

  it('passes the polled peers data to PeersInfo', () => {
    mockComposables(healthFixture, statusFixture, peersFixture)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(PeersInfo).props('peers')).toEqual(peersFixture)
  })

  it('passes null to PeersInfo while no data is available', () => {
    mockComposables(null, null, null)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(PeersInfo).props('peers')).toBeNull()
  })

  it('passes the polled files data to FilesInfo', () => {
    mockComposables(healthFixture, statusFixture, peersFixture, filesFixture)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(FilesInfo).props('files')).toEqual(filesFixture)
  })

  it('passes null to FilesInfo while no data is available', () => {
    mockComposables(null, null, null)

    const { wrapper } = mountHomeView()

    expect(wrapper.findComponent(FilesInfo).props('files')).toBeNull()
  })

  it('clears authentication and navigates to login when logging out', async () => {
    mockComposables(null, null, null)
    const { wrapper, router } = mountHomeView()
    const authStore = useAuthStore()
    authStore.login('alice', 'secret')

    await wrapper.get('.logout-button').trigger('click')
    await flushPromises()

    expect(authStore.isAuthenticated).toBe(false)
    expect(sessionStorage.getItem('nacs-credentials')).toBeNull()
    expect(router.currentRoute.value.name).toBe('login')
  })
})

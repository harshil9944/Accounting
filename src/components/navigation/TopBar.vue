<template>
  <header class="h-16 border-b border-border bg-white px-6 flex items-center justify-between">
    <div class="flex items-center gap-6">
      <div class="hidden md:flex items-center gap-3">
        <div class="h-10 w-10 rounded-lg bg-primary text-white font-semibold grid place-items-center">NB</div>
        <div class="leading-tight">
          <p class="text-xs text-muted">Company</p>
          <p class="font-semibold text-ink">{{ company.company.name }}</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-xs text-muted uppercase tracking-wide">Fiscal Year</span>
        <select v-model="selectedYear" class="input w-32">
          <option v-for="year in company.fiscalYears" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <button class="btn btn-secondary hidden sm:inline-flex" @click="router.push({ name: 'invoice-new' })">
        Create Invoice
      </button>
      <div class="relative">
        <button class="btn btn-ghost gap-2 border border-border" @click="toggleProfileMenu">
          <div class="h-9 w-9 rounded-full bg-primary text-white grid place-items-center font-semibold">
            {{ initials }}
          </div>
          <div class="hidden sm:flex flex-col items-start leading-tight">
            <span class="text-sm font-semibold text-ink">{{ user.name }}</span>
            <span class="text-xs text-muted">{{ user.role }}</span>
          </div>
          <ChevronDownIcon class="h-4 w-4 text-muted" />
        </button>
        <div
          v-if="menuOpen"
          class="absolute right-0 mt-2 w-52 rounded-xl bg-white shadow-soft border border-border p-2 z-10"
        >
          <button class="w-full text-left px-3 py-2 rounded-lg hover:bg-surface text-sm text-ink" @click="goSettings">
            Settings
          </button>
          <button class="w-full text-left px-3 py-2 rounded-lg hover:bg-surface text-sm text-danger" @click="logout">
            Logout
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useCompanyStore } from '../../stores/company'
import { useNotificationsStore } from '../../stores/notifications'

const company = useCompanyStore()
const auth = useAuthStore()
const router = useRouter()
const notifications = useNotificationsStore()

const user = computed(() => auth.user)
const initials = computed(() => auth.initials)
const selectedYear = computed({
  get: () => company.company.fiscalYear,
  set: (value: string) => company.setFiscalYear(value),
})

const menuOpen = ref(false)
const toggleProfileMenu = (event: MouseEvent) => {
  event.stopPropagation()
  menuOpen.value = !menuOpen.value
}

const closeMenu = () => {
  menuOpen.value = false
}

const goSettings = () => {
  router.push({ name: 'settings' })
  notifications.notify('Opening settings', 'info')
}

const logout = () => {
  notifications.notify('Logged out', 'success')
  menuOpen.value = false
  router.push({ name: 'dashboard' })
}

onMounted(() => {
  window.addEventListener('click', closeMenu)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', closeMenu)
})
</script>

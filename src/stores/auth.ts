import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface UserProfile {
  name: string
  email: string
  role: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile>({
    name: 'Avery Park',
    email: 'avery.park@northwindbooks.com',
    role: 'Finance Manager',
  })

  const initials = computed(() =>
    user.value.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  )

  return { user, initials }
})

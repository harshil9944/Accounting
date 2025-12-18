<template>
  <div class="space-y-6">
    <div>
      <p class="text-sm text-muted">Preferences</p>
      <h1 class="text-2xl font-semibold text-ink">Settings</h1>
      <p class="text-sm text-muted">Manage profile, company, and export options.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="card p-5 space-y-3">
        <p class="font-semibold text-ink">Profile</p>
        <div class="space-y-2 text-sm text-muted">
          <p>Name: {{ auth.user.name }}</p>
          <p>Email: {{ auth.user.email }}</p>
          <p>Role: {{ auth.user.role }}</p>
        </div>
        <button class="btn btn-primary" @click="notify('Profile saved')">Save</button>
      </div>
      <div class="card p-5 space-y-3">
        <p class="font-semibold text-ink">Exports</p>
        <p class="text-sm text-muted">Choose a default export format.</p>
        <div class="flex items-center gap-3">
          <label class="flex items-center gap-2 text-sm">
            <input type="radio" value="csv" v-model="exportFormat" /> CSV
          </label>
          <label class="flex items-center gap-2 text-sm">
            <input type="radio" value="pdf" v-model="exportFormat" /> PDF
          </label>
        </div>
        <button class="btn btn-secondary" @click="notify(`Default set to ${exportFormat.toUpperCase()}`)">Update</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useNotificationsStore } from '../stores/notifications'

const auth = useAuthStore()
const notifications = useNotificationsStore()
const exportFormat = ref<'csv' | 'pdf'>('csv')

const notify = (message: string) => notifications.notify(message, 'success')
</script>

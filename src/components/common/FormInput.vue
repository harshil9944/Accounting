<template>
  <label class="block text-sm font-medium text-ink">
    <span class="mb-1 inline-flex items-center gap-2">
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </span>
    <div class="relative">
      <input
        v-bind="$attrs"
        :value="modelValue"
        class="input"
        :placeholder="placeholder"
        @input="onInput"
      />
      <slot name="icon" />
    </div>
    <p v-if="hint" class="text-xs text-muted mt-1">{{ hint }}</p>
    <p v-if="error" class="text-xs text-danger mt-1">{{ error }}</p>
  </label>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  modelValue: string | number
  placeholder?: string
  required?: boolean
  error?: string
  hint?: string
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void
}>()

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

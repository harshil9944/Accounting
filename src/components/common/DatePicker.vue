<template>
  <label class="block text-sm font-medium text-ink">
    <span class="mb-1 inline-flex items-center gap-2">
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </span>
    <input
      type="date"
      class="input"
      :value="modelValue"
      @input="onInput"
      v-bind="$attrs"
      :max="max"
      :min="min"
    />
    <p v-if="hint" class="text-xs text-muted mt-1">{{ hint }}</p>
  </label>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  modelValue: string
  min?: string
  max?: string
  hint?: string
  required?: boolean
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
}>()

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

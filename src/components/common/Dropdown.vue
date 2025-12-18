<template>
  <label class="block text-sm font-medium text-ink">
    <span class="mb-1 inline-flex items-center gap-2">
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </span>
    <select class="input" :value="modelValue" @change="onChange" v-bind="$attrs">
      <option value="" disabled v-if="placeholder">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="hint" class="text-xs text-muted mt-1">{{ hint }}</p>
  </label>
</template>

<script setup lang="ts">
interface Option {
  label: string
  value: string | number
}

defineProps<{
  label: string
  options: Option[]
  modelValue: string | number
  placeholder?: string
  required?: boolean
  hint?: string
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void
}>()

const onChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

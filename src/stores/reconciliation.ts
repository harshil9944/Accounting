import { defineStore } from 'pinia'
import { ref } from 'vue'
import { reconciliationSeed } from '../mocks/data'

export const useReconciliationStore = defineStore('reconciliation', () => {
  const summary = ref({ ...reconciliationSeed })

  return { summary }
})

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { billsSeed } from '../mocks/data'
import type { Bill } from '../types/operations'

export const useBillsStore = defineStore('bills', () => {
  const bills = ref<Bill[]>([...billsSeed])

  const addBill = (payload: Bill) => bills.value.unshift(payload)

  return { bills, addBill }
})

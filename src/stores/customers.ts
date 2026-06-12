import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { customersSeed } from '../mocks/data'
import type { Customer } from '../types/operations'

export const useCustomersStore = defineStore('customers', () => {
  const customers = ref<Customer[]>([...customersSeed])

  const totalReceivables = computed(() =>
    customers.value.reduce((sum, c) => sum + c.balance, 0),
  )

  const addCustomer = (payload: Customer) => customers.value.unshift(payload)

  return { customers, totalReceivables, addCustomer }
})

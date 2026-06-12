import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { vendorsSeed } from '../mocks/data'
import type { Vendor } from '../types/operations'

export const useVendorsStore = defineStore('vendors', () => {
  const vendors = ref<Vendor[]>([...vendorsSeed])

  const totalPayables = computed(() =>
    vendors.value.reduce((sum, v) => sum + v.outstanding, 0),
  )

  const addVendor = (payload: Vendor) => vendors.value.unshift(payload)

  return { vendors, totalPayables, addVendor }
})

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCompanyStore = defineStore('company', () => {
  const company = ref({
    name: 'Northwind Books LLC',
    currency: 'USD',
    fiscalYear: 'FY 2025',
  })

  const fiscalYears = ref(['FY 2023', 'FY 2024', 'FY 2025', 'FY 2026'])

  const setFiscalYear = (year: string) => {
    company.value.fiscalYear = year
  }

  return { company, fiscalYears, setFiscalYear }
})

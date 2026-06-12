import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ledgerSeed } from '../mocks/data'
import type { LedgerLine } from '../types/operations'

export const useLedgerStore = defineStore('ledger', () => {
  const ledgerLines = ref<LedgerLine[]>([...ledgerSeed])

  const filterLedgerByAccount = (account?: string) =>
    account ? ledgerLines.value.filter((line) => line.account === account) : ledgerLines.value

  return { ledgerLines, filterLedgerByAccount }
})

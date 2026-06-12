import { defineStore } from 'pinia'
import { ref } from 'vue'
import { journalEntriesSeed } from '../mocks/data'
import type { JournalEntry } from '../types/operations'
import { useAccountsStore } from './accounts'

export const useJournalStore = defineStore('journal', () => {
  const journalEntries = ref<JournalEntry[]>([...journalEntriesSeed])

  const addJournalEntry = (payload: JournalEntry) => {
    const totalDebit = payload.lines.reduce((sum, line) => sum + line.debit, 0)
    const totalCredit = payload.lines.reduce((sum, line) => sum + line.credit, 0)
    if (Math.abs(totalDebit - totalCredit) > 0.001) {
      throw new Error(`Debits (${totalDebit.toFixed(2)}) must equal credits (${totalCredit.toFixed(2)})`)
    }
    journalEntries.value.unshift(payload)
    useAccountsStore().postJournalEntry(payload.lines)
  }

  return { journalEntries, addJournalEntry }
})

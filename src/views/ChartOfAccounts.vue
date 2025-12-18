<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Accounting</p>
        <h1 class="text-2xl font-semibold text-ink">Chart of Accounts</h1>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="accountStore.load()">Reload</button>
        <button class="btn btn-primary" @click="openModal()">Add Account</button>
      </div>
    </div>

    <DataTable
      :columns="columns"
      :rows="accountStore.accounts"
      empty-message="No accounts configured yet."
    >
      <template #cell-name="{ row }">
        <div class="flex flex-col">
          <span class="font-semibold text-ink">{{ row.name }}</span>
          <span class="text-xs text-muted">#{{ row.id }}</span>
        </div>
      </template>
      <template #cell-type="{ row }">
        <span class="px-2 py-1 rounded-full text-xs font-semibold bg-surface text-muted border border-border">
          {{ row.type }}
        </span>
      </template>
      <template #cell-balance="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.balance) }}</span>
      </template>
      <template #cell-status="{ row }">
        <span
          :class="[
            'px-2 py-1 rounded-full text-xs font-semibold',
            row.status === 'active' ? 'bg-green-50 text-success' : 'bg-slate-100 text-muted',
          ]"
        >
          {{ row.status }}
        </span>
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center gap-2 justify-end">
          <button class="btn btn-ghost text-xs" @click="openModal(row)">Edit</button>
          <button class="btn btn-secondary text-xs" @click="accountStore.toggleAccountStatus(row.id)">
            {{ row.status === 'active' ? 'Disable' : 'Enable' }}
          </button>
        </div>
      </template>
    </DataTable>

    <Modal :open="modalOpen" :title="editingAccount ? 'Edit Account' : 'New Account'" @close="modalOpen = false">
      <div class="space-y-4">
        <FormInput label="Account name" v-model="form.name" required />
        <Dropdown label="Type" v-model="form.type" :options="typeOptions" />
        <FormInput label="Balance" type="number" v-model="form.balance" />
        <Dropdown
          label="Status"
          v-model="form.status"
          :options="[
            { label: 'Active', value: 'active' },
            { label: 'Disabled', value: 'disabled' },
          ]"
        />
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="modalOpen = false">Cancel</button>
        <button class="btn btn-primary" @click="saveAccount">Save</button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import DataTable from '../components/common/DataTable.vue'
import Dropdown from '../components/common/Dropdown.vue'
import FormInput from '../components/common/FormInput.vue'
import Modal from '../components/common/Modal.vue'
import { useAccountsStore } from '../stores/accounts'
import type { Account } from '../types/account'
import { formatCurrency } from '../utils/format'

const accountStore = useAccountsStore()

const columns = [
  { key: 'name', label: 'Account Name' },
  { key: 'type', label: 'Type' },
  { key: 'balance', label: 'Balance', align: 'right' as const },
  { key: 'status', label: 'Status', align: 'center' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const typeOptions = [
  { label: 'Asset', value: 'Asset' },
  { label: 'Liability', value: 'Liability' },
  { label: 'Equity', value: 'Equity' },
  { label: 'Income', value: 'Income' },
  { label: 'Expense', value: 'Expense' },
]

const modalOpen = ref(false)
const editingAccount = ref<Account | null>(null)
const form = reactive({
  name: '',
  type: 'Asset',
  balance: 0,
  status: 'active',
})

const openModal = (account?: Account) => {
  modalOpen.value = true
  editingAccount.value = account ?? null
  if (account) {
    Object.assign(form, account)
  } else {
    Object.assign(form, { name: '', type: 'Asset', balance: 0, status: 'active' })
  }
}

const saveAccount = () => {
  if (editingAccount.value) {
    accountStore.updateAccount(editingAccount.value.id, { ...form })
  } else {
    accountStore.addAccount({ ...form })
  }
  modalOpen.value = false
}
</script>

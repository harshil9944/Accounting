<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-muted">Invoices</p>
        <h1 class="text-2xl font-semibold text-ink">
          {{ isEdit ? 'Edit Invoice' : 'Create Invoice' }}
        </h1>
        <p class="text-sm text-muted">Draft or send invoices with calculated totals.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="router.back()">Cancel</button>
        <button class="btn btn-primary" @click="save('Draft')">Save as Draft</button>
        <button class="btn btn-primary" @click="save('Sent')">Mark as Sent</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="card p-5 lg:col-span-2 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Customer"
            v-model="form.customer"
            placeholder="Select or type customer"
            :error="errors.customer"
            required
          />
          <FormInput label="Invoice #" :model-value="form.id || 'Auto-assigned'" disabled />
          <DatePicker label="Invoice Date" v-model="form.date" required />
          <DatePicker label="Due Date" v-model="form.dueDate" required />
        </div>

        <div class="mt-4">
          <div class="flex items-center justify-between mb-2">
            <p class="font-semibold text-ink">Line Items</p>
            <button class="btn btn-secondary" @click="addLineItem">Add line</button>
          </div>
          <div class="overflow-x-auto border border-border rounded-xl">
            <table class="min-w-full">
              <thead class="bg-surface">
                <tr>
                  <th class="px-3 py-2 text-left text-xs text-muted uppercase">Description</th>
                  <th class="px-3 py-2 text-left text-xs text-muted uppercase">Qty</th>
                  <th class="px-3 py-2 text-left text-xs text-muted uppercase">Rate</th>
                  <th class="px-3 py-2 text-left text-xs text-muted uppercase">Tax %</th>
                  <th class="px-3 py-2 text-left text-xs text-muted uppercase text-right">Line Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in form.lineItems" :key="item.id" class="border-t border-border">
                  <td class="px-3 py-2">
                    <input
                      v-model="item.description"
                      class="input"
                      placeholder="Description"
                      required
                    />
                  </td>
                  <td class="px-3 py-2">
                    <input v-model.number="item.quantity" type="number" min="1" class="input" />
                  </td>
                  <td class="px-3 py-2">
                    <input v-model.number="item.rate" type="number" min="0" class="input" />
                  </td>
                  <td class="px-3 py-2">
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      class="input"
                      :value="parseFloat((item.tax * 100).toFixed(4))"
                      @input="item.tax = +($event.target as HTMLInputElement).value / 100"
                    />
                  </td>
                  <td class="px-3 py-2 text-right font-semibold text-ink">
                    {{ formatCurrency(lineTotal(item)) }}
                  </td>
                  <td class="px-3 py-2 text-right">
                    <button class="btn btn-ghost text-danger" @click="removeLineItem(index)" v-if="form.lineItems.length > 1">
                      Remove
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <div class="card p-5 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-muted">Subtotal</span>
            <span class="font-semibold text-ink">{{ formatCurrency(subtotal) }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-muted">Tax</span>
            <span class="font-semibold text-ink">{{ formatCurrency(taxTotal) }}</span>
          </div>
          <div class="flex items-center justify-between border-t border-border pt-3">
            <span class="text-muted">Total</span>
            <span class="text-xl font-bold text-ink">{{ formatCurrency(grandTotal) }}</span>
          </div>
        </div>
        <div class="card p-5 space-y-3">
          <p class="font-semibold text-ink">Summary</p>
          <div class="text-sm text-muted space-y-1">
            <p>Draft to save progress. "Mark as Sent" will move invoice into receivables.</p>
            <p class="text-ink font-semibold">Status: {{ form.status }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DatePicker from '../components/common/DatePicker.vue'
import FormInput from '../components/common/FormInput.vue'
import { useInvoiceStore } from '../stores/invoices'
import type { InvoiceLineItem, InvoiceStatus } from '../types/invoice'
import { formatCurrency } from '../utils/format'

const props = defineProps<{
  id?: string
  mode: 'create' | 'edit'
}>()

const router = useRouter()
const invoiceStore = useInvoiceStore()
const isEdit = computed(() => props.mode === 'edit')

const defaultLineItem = (): InvoiceLineItem => ({
  id: crypto.randomUUID(),
  description: '',
  quantity: 1,
  rate: 0,
  tax: 0,
})

const form = reactive({
  id: '',
  customer: '',
  date: new Date().toISOString().slice(0, 10),
  dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString().slice(0, 10),
  status: 'Draft' as InvoiceStatus,
  currency: 'USD',
  lineItems: [defaultLineItem()],
})

const errors = reactive<Record<string, string>>({})

onMounted(() => {
  if (isEdit.value && props.id) {
    const existing = invoiceStore.getInvoice(props.id)
    if (existing) {
      Object.assign(form, existing)
      form.lineItems = existing.lineItems.map((item) => ({ ...item }))
    }
  }
})

const lineTotal = (item: InvoiceLineItem) => item.quantity * item.rate * (1 + item.tax)

const subtotal = computed(() => form.lineItems.reduce((sum, item) => sum + item.quantity * item.rate, 0))
const taxTotal = computed(() => form.lineItems.reduce((sum, item) => sum + item.quantity * item.rate * item.tax, 0))
const grandTotal = computed(() => subtotal.value + taxTotal.value)

const addLineItem = () => form.lineItems.push(defaultLineItem())
const removeLineItem = (index: number) => form.lineItems.splice(index, 1)

const validate = () => {
  errors.customer = form.customer ? '' : 'Customer is required'
  return !errors.customer
}

const save = (status: InvoiceStatus) => {
  if (!validate()) return
  form.status = status
  invoiceStore.saveInvoice({
    ...form,
    status,
    lineItems: form.lineItems,
  })
  router.push({ name: 'invoices' })
}
</script>

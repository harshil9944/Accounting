import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './style.css'
import { useAccountsStore } from './stores/accounts'
import { useInvoiceStore } from './stores/invoices'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.mount('#app')

useInvoiceStore().fetchInvoices()
useAccountsStore().load()

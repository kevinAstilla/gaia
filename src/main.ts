import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { IonicVue } from '@ionic/vue'
import './assets/main.css'

import App from './App.vue'
import router from './router'

/* Ionic CSS */
import '@ionic/vue/css/core.css'
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'

/* Your CSS (Tailwind) */
import './assets/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(IonicVue)
app.use(router)


router.isReady().then(() => {
    app.mount('#app')
})

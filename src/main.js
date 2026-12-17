import { createApp } from 'vue'
import App from './App.vue'
import { cardConfig, formatCardText } from './config.js'

document.title = cardConfig.meta.title
const description = document.querySelector('meta[name="description"]')
description?.setAttribute('content', formatCardText(cardConfig.meta.description, cardConfig.people))

import '../styles.css'
import '../enhancements.css'
import '../polish.css'
import '../poster.css'
import '../reference.css'
import '../steps.css'
import '../page-details.css'
import '../sidebar.css'
import '../date-page.css'
import '../letter-page.css'
import '../museum-page.css'
import '../dinner-page.css'
import '../mobile-performance.css'
import '../cover-layout.css'

createApp(App).mount('#app')

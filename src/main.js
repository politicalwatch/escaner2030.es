import { createApp } from 'vue';
import App from './App.vue';
import router from '@/router';
import { createPinia } from 'pinia';
import { createI18n } from 'vue-i18n';
import { configure as configureGtag } from 'vue-gtag';
import messages from '@/i18n/messages';

const i18n = createI18n({
  locale: import.meta.env.VITE_DEFAULT_LOCALE,
  fallbackLocale: import.meta.env.VITE_FALLBACK_LOCALE || 'es',
  messages,
});

const app = createApp(App);
app.use(i18n);
app.use(router);
app.use(createPinia());
// Google Analytics is loaded by the cookie banner once the visitor accepts (footer-block.vue).
configureGtag({
  tagId: import.meta.env.VITE_GA_ID,
  initMode: 'manual',
  pageTracker: { router },
});

app.mount('#app');

<template>
  <div>
    <div
      id="footer"
      class="o-container o-container--fluid o-section u-bg-white"
    >
      <div class="o-container">
        <div class="o-grid">
          <div class="o-grid__col u-3@sm u-margin-top-4">
            <p class="u-text-overline">{{ $t('common.footer.developedBy') }}</p>
            <a href="http://politicalwatch.es" target="_blank"
              ><img
                src="/img/logo-politicalwatch.png"
                class="big"
                alt="Logo de Political Watch"
            /></a>
          </div>
          <div class="o-grid__col u-8@sm u-offset-1@sm u-margin-top-4">
            <p class="u-text-overline">{{ $t('common.footer.supportedBy') }}</p>
            <div class="o-grid">
              <div class="o-grid__col u-7@sm">
                <a
                  href="http://www.exteriores.gob.es/Portal/es/Ministerio/SecretariosDeEstado/SecretariaDeEstadoCooperacionInternacional/Paginas/Inicio.aspx"
                  target="_blank"
                  ><img
                    src="/img/maeuec-seci.jpg"
                    class="big"
                    alt="Logo de la Secretaria de Estado de Cooperación (Ministerio de Asuntos Exteriores, Unión Europea y Cooperación) del Gobierno de España"
                /></a>
              </div>
            </div>
          </div>
        </div>
        <div class="o-grid">
          <div class="o-grid__col u-12@sm u-margin-top-4">
            <p class="u-color-secondary-dark u-text-tbody2">
              {{ new Date().getFullYear() }} Political Watch -
              {{ $t('common.footer.copy') }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div
      class="c-decorator"
      style="background-image: url('/img/multicolor.jpg')"
    ></div>

    <vue-cookie-accept-decline
      :debug="false"
      :disableDecline="false"
      :showPostponeButton="false"
      @clicked-accept="cookieClickedAccept"
      @clicked-decline="cookieClickedDecline"
      @status="cookieStatus"
      elementId="cookiePanel"
      ref="cookiePanel"
      transitionName="slideFromBottom"
      type="floating"
    >
      <template #message>
        {{ $t('common.cookies.info') }}
      </template>

      <template #declineContent>{{ $t('common.cookies.decline') }}</template>
      <template #acceptContent>{{ $t('common.cookies.accept') }}</template>
    </vue-cookie-accept-decline>
  </div>
</template>

<script>
import VueCookieAcceptDecline from 'vue-cookie-accept-decline';
import 'vue-cookie-accept-decline/dist/vue-cookie-accept-decline.css';
import { addGtag, consent } from 'vue-gtag';

import { TipiIcon } from '@politicalwatch/tipi-uikit';

let analyticsLoaded = false;

// Google Analytics is only loaded after the visitor accepts cookies.
function enableAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  consent('default', { ad_storage: 'granted', analytics_storage: 'granted' });
  addGtag();
}

function disableAnalytics() {
  if (analyticsLoaded) {
    consent('update', { ad_storage: 'denied', analytics_storage: 'denied' });
  }
  removeAnalyticsCookies();
}

// GA sets its cookies on the registrable domain (`.escaner2030.es`), so every
// domain level is cleared, not just the current host.
function removeAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'));
  const labels = location.hostname.split('.');
  const domains = labels.map((_, index) => labels.slice(index).join('.'));

  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}

export default {
  name: 'footer-block',
  components: {
    VueCookieAcceptDecline,
    TipiIcon,
  },
  methods: {
    // Also runs on load: without consent (declined or not answered yet),
    // GA cookies left by earlier visits are removed.
    cookieStatus: (val) => {
      if (val === 'accept') enableAnalytics();
      else disableAnalytics();
    },
    cookieClickedAccept: () => enableAnalytics(),
    cookieClickedDecline: () => disableAnalytics(),
  },
};
</script>

<style scoped lang="scss">
#footer {
  .o-container {
    border-top: 1px solid #ddd;
  }
}
</style>

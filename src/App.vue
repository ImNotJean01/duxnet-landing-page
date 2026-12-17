<script setup lang="ts">
import { useRoute } from 'vue-router'
import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { CLIENT_AREA_URL } from '@/utils/links'

const route = useRoute()
</script>

<template>
  <!-- Cabeçalho e rodapé são os mesmos em todas as páginas; rotas com `meta.hideHeader` ficam sem
       o cabeçalho (ex.: /empresas) -->
  <SiteHeader v-if="!route.meta.hideHeader" :client-area-url="CLIENT_AREA_URL" />
  <RouterView />
  <SiteFooter :client-area-url="CLIENT_AREA_URL" />
</template>

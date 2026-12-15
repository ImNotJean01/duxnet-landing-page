<script setup lang="ts">
import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { CLIENT_AREA_URL } from '@/utils/links'
</script>

<template>
  <!-- Cabeçalho e rodapé são os mesmos em todas as páginas -->
  <SiteHeader :client-area-url="CLIENT_AREA_URL" />
  <RouterView />
  <SiteFooter :client-area-url="CLIENT_AREA_URL" />
</template>

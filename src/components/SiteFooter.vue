<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import JeanSignatureBadge from '@/components/JeanSignatureBadge.vue'
import SiteLogo from '@/components/SiteLogo.vue'
import { whatsappLink } from '@/utils/whatsapp'

defineProps<{
  clientAreaUrl: string
}>()

const year = new Date().getFullYear()

const links = [
  { label: 'Planos', to: { path: '/', hash: '#planos' } },
  { label: 'Para sua empresa', to: '/empresas' },
  { label: 'Nossa internet', to: { path: '/', hash: '#nossa-internet' } },
  { label: 'Onde atuamos', to: { path: '/', hash: '#onde-atuamos' } },
  { label: 'Sobre nós', to: { path: '/', hash: '#sobre-nos' } },
  { label: 'Perguntas frequentes', to: '/perguntas-frequentes' },
]

const socials = [
  { name: 'Facebook', icon: 'mdi:facebook', href: 'https://www.facebook.com/clicknetfacil/' },
  { name: 'Instagram', icon: 'mdi:instagram', href: 'https://www.instagram.com/duxnetoficial' },
  { name: 'YouTube', icon: 'mdi:youtube', href: 'https://www.youtube.com/@Duxnet7796' },
]

const portfolioUrl = 'https://pedropereiran.github.io/portfolio/'
</script>

<template>
  <footer class="border-t border-neutral-200 bg-page-alt px-5 pt-14 pb-8 text-neutral-600 sm:px-10">
    <div class="mx-auto flex max-w-6xl flex-col gap-10">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <!-- Marca -->
        <div class="flex flex-col gap-3">
          <RouterLink to="/#hero-section" class="w-fit">
            <SiteLogo class="h-10" />
          </RouterLink>
          <p class="max-w-xs text-sm">
            Sempre gerando soluções: internet fibra na cidade e no campo, telefonia, ponto
            eletrônico e Duxmóvel.
          </p>

          <!-- Redes sociais -->
          <ul class="mt-2 flex gap-3" aria-label="Redes sociais da Duxnet">
            <li v-for="social in socials" :key="social.name">
              <a
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Duxnet no ${social.name}`"
                :title="social.name"
                class="flex size-10 items-center justify-center rounded-full border border-neutral-300 bg-page text-neutral-700 transition hover:scale-110 hover:border-red-600 hover:bg-red-600 hover:text-white motion-reduce:hover:scale-100"
              >
                <Icon :icon="social.icon" class="size-5" />
              </a>
            </li>
          </ul>
        </div>

        <!-- Navegação -->
        <nav class="flex flex-col gap-3 text-sm">
          <span class="font-semibold text-neutral-900">Navegação</span>
          <RouterLink
            v-for="link in links"
            :key="link.label"
            :to="link.to"
            class="w-fit transition-colors hover:text-red-600"
          >
            {{ link.label }}
          </RouterLink>
          <a
            :href="clientAreaUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="w-fit transition-colors hover:text-red-600"
          >
            Área do cliente
          </a>
        </nav>

        <!-- Contato -->
        <div class="flex flex-col gap-3 text-sm">
          <span class="font-semibold text-neutral-900">Contato</span>
          <a
            :href="whatsappLink('Olá! Vim pelo site da Duxnet e gostaria de falar com vocês.')"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex w-fit items-center gap-2 transition-colors hover:text-red-600"
          >
            <Icon icon="lucide:message-circle" class="size-4 text-red-600" />
            (69) 3441-6060
          </a>
          <a
            href="mailto:contato@duxnet.com.br"
            class="inline-flex w-fit items-center gap-2 transition-colors hover:text-red-600"
          >
            <Icon icon="lucide:mail" class="size-4 text-red-600" />
            contato@duxnet.com.br
          </a>
          <div class="flex items-start gap-2">
            <Icon icon="lucide:clock" class="mt-0.5 size-4 shrink-0 text-red-600" />
            <div class="flex flex-col gap-3">
              <div class="flex flex-col gap-1">
                <span class="font-medium text-neutral-800">Suporte</span>
                <span>Segunda a sábado: 08h às 20h</span>
                <span>Domingos e feriados: 08h às 18h</span>
              </div>
              <div class="flex flex-col gap-1">
                <span class="font-medium text-neutral-800">Comercial e financeiro</span>
                <span>Segunda a sexta: 08h às 18h</span>
                <span>Sábados: 08h às 12h</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Direitos e créditos -->
      <div
        class="flex flex-col items-center gap-4 border-t border-neutral-300/70 pt-6 text-sm sm:flex-row sm:justify-between"
      >
        <!-- Só a marca e os dados da empresa; o código e o design têm as licenças do repositório -->
        <p class="text-center sm:text-left">
          <span class="whitespace-nowrap">© 2008–{{ year }} Duxnet</span> ·
          <span class="whitespace-nowrap">DUX TELECOM LTDA</span> ·
          <span class="whitespace-nowrap">CNPJ 09.443.451/0001-78</span> ·
          <RouterLink
            to="/documentos"
            class="font-semibold text-neutral-900 transition-colors hover:text-red-600"
            >Documentos</RouterLink
          >
        </p>
        <div class="flex flex-wrap items-center justify-center gap-1">
          <a
            :href="portfolioUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs transition-colors hover:bg-page-hover hover:text-neutral-900"
          >
            <!-- O fundo cinza (zinc não muda com o tema) separa a cabeça preta do fundo escuro no modo dark -->
            <span
              class="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-zinc-300 transition-transform group-hover:-rotate-12"
            >
              <img src="/pedro-logo.png" alt="" class="size-5 shrink-0" />
            </span>
            Made by <span class="font-semibold text-neutral-900">Pedro</span>
          </a>
          <span class="text-neutral-400 select-none" aria-hidden="true">·</span>
          <JeanSignatureBadge />
        </div>
      </div>
    </div>
  </footer>
</template>

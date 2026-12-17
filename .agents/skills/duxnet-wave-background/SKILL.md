---
name: duxnet-wave-background
description: Padrão de fundo com fitas cinza animadas (AnimatedWaveBackground.vue) da landing page Duxnet. Use ao criar ou ajustar seções neutras/brancas que devem ter as ondas animadas no fundo, mantendo as faixas vermelhas sem elas.
---

# Fundo de ondas animadas da Duxnet

As seções neutras (fundo `bg-page`, `bg-page-alt` ou `bg-surface`) usam as "fitas" cinza que
ondulam devagar, no estilo seda dos posts da Duxnet. As faixas vermelhas (`RedBackdrop.vue`,
painéis com degradê vermelho) **não** recebem as ondas.

## Peças

- `src/components/AnimatedWaveBackground.vue`: desenha as fitas num `<canvas>` em baixa resolução,
  só anima quando está na tela e fica parado com `prefers-reduced-motion`. Troca de cor sozinho com
  o tema (claro/escuro), lendo `--wave-light`, `--wave-mid` e `--wave-low` do `src/index.css`.
- `src/utils/waves.ts`: `spreadWaves(count, height, seed)` gera as fitas. A mesma semente sempre gera
  o mesmo desenho; use uma semente diferente por seção para elas não ficarem iguais.

## Como aplicar numa seção

```vue
<script lang="ts" setup>
import AnimatedWaveBackground from '@/components/AnimatedWaveBackground.vue'
import { spreadWaves } from '@/utils/waves'

const sectionWaves = spreadWaves(6, 900, 23) // 6 fitas, semente 23
</script>

<template>
  <!-- O pai precisa de `relative isolate overflow-hidden` e de um fundo neutro -->
  <section class="relative isolate overflow-hidden bg-page px-5 py-16 sm:px-10 sm:py-24">
    <AnimatedWaveBackground :waves="sectionWaves" />
    <!-- conteúdo -->
  </section>
</template>
```

## Regras

1. Sempre `relative isolate overflow-hidden` no elemento pai: o canvas fica em `absolute inset-0 -z-10`.
2. Só em fundos neutros. Nada de ondas em faixas vermelhas ou painéis escuros.
3. 6 ou 7 fitas por seção (`count`) e `height` 900 (o viewBox do componente).
4. Uma semente nova por seção. Já usadas: hero da home (fitas fixas), `/empresas` 21 a 25.
5. Cards por cima das ondas usam `bg-surface` com borda `border-neutral-200` para manter a leitura.

## Onde está aplicado

- Home: `HeroSection.vue`.
- `/empresas` (`src/views/BusinessView.vue`): Hero, Soluções integradas, Engenharia de rede,
  Configurador e Mini-FAQ.

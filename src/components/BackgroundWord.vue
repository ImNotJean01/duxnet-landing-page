<script lang="ts" setup>
// Palavra gigante e quase transparente no fundo de uma seção, na vertical, colada na borda
// da tela e cortada pela metade. Fica atrás de todo o conteúdo: o elemento pai precisa de
// `relative isolate overflow-hidden`.
withDefaults(
  defineProps<{
    side: 'left' | 'right'
    word?: string
  }>(),
  { word: 'DUXNET' },
)
</script>

<template>
  <span
    aria-hidden="true"
    class="background-word pointer-events-none absolute top-1/2 -z-10 leading-none font-black tracking-tight text-red-600/[0.07] select-none"
    :class="side === 'left' ? 'background-word--left left-0' : 'background-word--right right-0'"
  >
    {{ word }}
  </span>
</template>

<style scoped>
.background-word {
  /* Escrita na vertical; o tamanho acompanha a altura da tela, para caber na seção */
  writing-mode: vertical-rl;
  font-size: clamp(9rem, 26vh, 20rem);
  white-space: nowrap;
}

/* O topo das letras fica virado para dentro da página (visível) e a parte de baixo é que
   sai da tela. O translate horizontal (50%) diz quanto da palavra fica para fora:
   aumente para esconder mais, diminua para mostrar mais. */

/* Lado esquerdo: lida de cima para baixo, com o topo das letras apontando para a direita */
.background-word--left {
  transform: translate(-50%, -50%);
}

/* Lado direito: lida de baixo para cima, com o topo das letras apontando para a esquerda */
.background-word--right {
  transform: translate(50%, -50%) rotate(180deg);
}
</style>

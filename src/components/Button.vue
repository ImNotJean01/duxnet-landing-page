<script lang="ts" setup>
// Com `href`, vira um link (<a>) com a mesma aparência; sem, é um <button> normal.
// Com `external`, o link abre em outra aba.
const props = defineProps<{
  href?: string
  external?: boolean
}>()
</script>

<template>
  <component
    :is="props.href ? 'a' : 'button'"
    :href="props.href"
    :type="props.href ? undefined : 'button'"
    :target="props.href && props.external ? '_blank' : undefined"
    :rel="props.href && props.external ? 'noopener noreferrer' : undefined"
    class="m-0 inline-flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition duration-200 hover:scale-105 active:scale-95 motion-reduce:hover:scale-100"
  >
    <slot />
  </component>
</template>

import type { ObjectDirective } from 'vue'

// Diretiva `v-reveal`: o elemento aparece subindo de leve quando o usuário rola até ele.
// O valor (opcional) é o atraso em ms, para itens lado a lado entrarem um depois do outro:
//   <div v-reveal>  <li v-for="(item, index) in items" v-reveal="index * 90">
// Acontece uma vez só por elemento. Quem prefere menos movimento já vê tudo no lugar.

const animations = new WeakMap<Element, Animation>()

// A margem enorme em cima conta como "já visto" o que ficou para trás, por exemplo ao pular
// direto para uma seção pelo menu. Embaixo, espera o elemento entrar um pouco na tela.
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer.unobserve(entry.target)
      animations.get(entry.target)?.play()
    }
  },
  { rootMargin: '100000px 0px -12% 0px' },
)

export const vReveal: ObjectDirective<HTMLElement, number | undefined> = {
  mounted(element, { value = 0 }) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Pausada no começo, a animação deixa o elemento invisível até chegar a vez dele. Assim não
    // mexe no CSS do elemento nem nas transições de hover dos cards.
    const animation = element.animate(
      [
        { opacity: 0, translate: '0 28px' },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: 650, delay: value, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
    )
    animation.pause()
    animations.set(element, animation)
    observer.observe(element)
  },
  beforeUnmount(element) {
    observer.unobserve(element)
    animations.get(element)?.cancel()
  },
}

import { ref } from 'vue'

// Modo claro/escuro. Sem escolha salva, segue o aparelho da pessoa. A classe `dark` já chega no
// <html> pelo script do index.html, antes de a página aparecer, para não piscar no tema errado.
const STORAGE_KEY = 'duxnet-theme'
const system = window.matchMedia('(prefers-color-scheme: dark)')

export const isDark = ref(document.documentElement.classList.contains('dark'))

function apply(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
  isDark.value = dark
}

function savedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    // Navegador com armazenamento bloqueado: só não lembra a escolha
    return null
  }
}

export function toggleTheme() {
  apply(!isDark.value)
  try {
    localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
  } catch {
    // Idem
  }
}

system.addEventListener('change', (event) => {
  if (!savedTheme()) apply(event.matches)
})

/** Valor atual de uma cor do index.css, para o que é desenhado em canvas */
export function themeColor(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

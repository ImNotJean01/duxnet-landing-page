import { ref } from 'vue'

export type PlansTab = 'urbana' | 'rural' | 'empresas' | 'chip'

// Aba aberta na seção "O que oferecemos". Fica aqui para os links do header poderem abrir a
// seção já na aba certa, inclusive a partir de outras páginas.
export const plansTab = ref<PlansTab>('urbana')

// Partes das abas que têm link próprio (o id de cada uma) e a aba em que ficam
export const hashTabs: Record<string, PlansTab> = {
  '#planos-cidade': 'urbana',
  '#planos-rural': 'rural',
  '#duxmovel': 'chip',
  '#ponto-eletronico': 'empresas',
  '#telefonia': 'empresas',
  '#planos-empresariais': 'empresas',
  '#planos-via-radio': 'rural',
}

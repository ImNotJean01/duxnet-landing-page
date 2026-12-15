import cacheStep1 from '@/assets/faq/cache-01.png'
import cacheStep2 from '@/assets/faq/cache-02.png'
import cacheStep3 from '@/assets/faq/cache-03.png'
import { CLIENT_AREA_URL } from '@/utils/links'
import { whatsappLink } from '@/utils/whatsapp'

/** Uma resposta é uma sequência de blocos, mostrados na ordem em que aparecem. */
export type AnswerBlock =
  | { type: 'text'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'link'; label: string; icon: string; href: string }
  | { type: 'image'; src: string; alt: string; text: string }

export interface FaqItem {
  question: string
  answer: AnswerBlock[]
}

export interface FaqCategory {
  value: string
  label: string
  shortLabel?: string
  icon: string
  items: FaqItem[]
}

const text = (value: string): AnswerBlock => ({ type: 'text', text: value })
const list = (...items: string[]): AnswerBlock => ({ type: 'list', items })
const steps = (...items: string[]): AnswerBlock => ({ type: 'steps', items })
const whatsapp = (label: string, message: string): AnswerBlock => ({
  type: 'link',
  label,
  icon: 'lucide:message-circle',
  href: whatsappLink(message),
})

/** "Como acionar o setor?" é igual nos três setores; só muda o nome do suporte a pedir. */
const contactSector = (sector: string): FaqItem => ({
  question: 'Como acionar o setor?',
  answer: [
    text(
      `Entre em contato pela nossa plataforma de atendimento, no WhatsApp (69) 3441-6060, e solicite ${sector} ao nosso robô de atendimento. Depois disso, ele transfere você para um atendente humano.`,
    ),
    whatsapp('Chamar no WhatsApp', `Olá! Gostaria de atendimento: ${sector}.`),
  ],
})

export const faqCategories: FaqCategory[] = [
  {
    value: 'comercial',
    label: 'Comercial',
    icon: 'lucide:handshake',
    items: [
      contactSector('suporte comercial'),
      {
        question: 'Existe fibra óptica em todos os bairros de Cacoal/RO?',
        answer: [text('Sim, a equipe Duxnet está atendendo todos os bairros de Cacoal!')],
      },
      {
        question: 'Vou ter minha velocidade reduzida quando atingir o limite do pacote/plano?',
        answer: [
          text(
            'Não. Nossos serviços não funcionam como um pacote de dados. Oferecemos uma conexão estável e com uso ilimitado: a velocidade é constante 24 horas por dia, 7 dias por semana, sem limite de download ou upload.',
          ),
        ],
      },
      {
        question: 'Posso ter mais de um contrato em meu nome?',
        answer: [
          text(
            'Pode, sim! Ao contratar nossos serviços, criamos um cadastro em seu nome, e nele você pode ter quantos contratos desejar.',
          ),
        ],
      },
      {
        question: 'Depois de quanto tempo posso aumentar os megas do meu plano?',
        answer: [
          text(
            'Não é necessário aguardar. Se quiser fazer o upgrade do seu plano, é só entrar em contato com a gente.',
          ),
          whatsapp('Quero fazer upgrade', 'Olá! Gostaria de aumentar os megas do meu plano.'),
        ],
      },
      {
        question: 'Depois de quanto tempo posso diminuir os megas do meu plano?',
        answer: [
          text('É necessário aguardar o término da sua fidelidade para fazer o downgrade do plano.'),
        ],
      },
      {
        question: 'Após 12 meses de contrato, vou parar de receber internet da empresa?',
        answer: [
          text(
            'Não. Você pode renovar seu contrato com a gente ou apenas solicitar os novos boletos ao nosso financeiro.',
          ),
        ],
      },
      {
        question: 'Como enviar meus dados pessoais para realização de cadastro?',
        answer: [
          text('Para fazer o cadastro, precisamos das seguintes informações:'),
          list(
            'RG (frente e verso), CPF ou CNH',
            'Uma foto segurando seu documento com foto (RG ou CNH) ao lado do rosto, para confirmação de identidade',
            'Endereço da residência',
            'Referências da residência, como cor do muro, cor do portão e se é casa de esquina',
            'Naturalidade (cidade onde nasceu)',
            'Estado civil',
            'Profissão',
            'E-mail',
            'Data de vencimento da fatura que você prefere: 05, 12, 19 ou 26',
            'Se foi indicado por algum cliente, o nome dele',
          ),
        ],
      },
      {
        question: 'Como enviar minha localização para o atendente?',
        answer: [
          steps(
            'Abra a conversa com a Duxnet no WhatsApp.',
            'Toque no ícone de anexo (o clipe, ao lado do campo de mensagem).',
            'Escolha “Localização” e, se o celular pedir, permita o acesso.',
            'Estando no endereço da instalação, toque em “Enviar localização atual”.',
          ),
        ],
      },
      {
        question: 'Como assinar meu contrato e termo?',
        answer: [
          steps(
            'Abra o aplicativo Duxnet e entre com seu e-mail e senha.',
            'Vá até “Contratos” e, no contrato com status “Aguardando assinatura”, toque em “Assinar contrato”.',
            'Assine com o dedo no quadro e toque no botão de confirmar. Se errar, use o botão ao lado para limpar.',
            'Faça o mesmo em “Termos”, no termo que estiver aguardando assinatura.',
          ),
        ],
      },
    ],
  },
  {
    value: 'financeiro',
    label: 'Financeiro',
    icon: 'lucide:wallet',
    items: [
      contactSector('suporte financeiro'),
      {
        question: 'Depois de quanto tempo posso abaixar os megas do meu plano?',
        answer: [
          text('É necessário aguardar o término da sua fidelidade para fazer o downgrade do plano.'),
        ],
      },
      {
        question: 'Não recebi a fatura desse mês, como faço para pagá-la?',
        answer: [
          text(
            'A 2ª via da fatura está disponível na Área do Cliente. Você também pode solicitar por e-mail, pelas redes sociais ou retirá-la na unidade da sua região. Não se esqueça de manter seu cadastro sempre atualizado.',
          ),
          {
            type: 'link',
            label: 'Abrir a Área do Cliente',
            icon: 'lucide:user',
            href: CLIENT_AREA_URL,
          },
        ],
      },
      {
        question: 'Quais as formas de pagamento de mensalidades?',
        answer: [
          text(
            'Os pagamentos podem ser feitos por boleto bancário, cartão de crédito, Pix e débito em conta.',
          ),
        ],
      },
      {
        question: 'Como pagar a fatura via boleto pelo aplicativo?',
        answer: [
          steps(
            'Abra o aplicativo Duxnet e entre com seu e-mail e senha.',
            'Em “Faturas”, abra a fatura que deseja pagar.',
            'Toque em “Copiar código de barras” e pague no aplicativo do seu banco.',
          ),
        ],
      },
      {
        question: 'Como pagar a fatura via Pix pelo aplicativo?',
        answer: [
          steps(
            'Abra o aplicativo Duxnet e entre com seu e-mail e senha.',
            'Em “Faturas”, abra a fatura que deseja pagar.',
            'Toque em “PIX” e conclua o pagamento no aplicativo do seu banco.',
          ),
        ],
      },
      {
        question: 'Como pagar a fatura via cartão de crédito pelo aplicativo?',
        answer: [
          steps(
            'Abra o aplicativo Duxnet e entre com seu e-mail e senha.',
            'Em “Faturas”, abra a fatura que deseja pagar.',
            'Toque em “Pagar com cartão de crédito” e siga as instruções na tela.',
          ),
        ],
      },
    ],
  },
  {
    value: 'suporte',
    label: 'Suporte técnico',
    shortLabel: 'Suporte',
    icon: 'lucide:headset',
    items: [
      contactSector('suporte técnico'),
      {
        // Os mesmos horários do rodapé (SiteFooter.vue)
        question: 'Quais os horários de funcionamento da empresa?',
        answer: [
          text('Oferecemos suporte técnico online gratuito!'),
          list(
            'Suporte: segunda a sábado, das 08h às 20h; domingos e feriados, das 08h às 18h',
            'Comercial e financeiro: segunda a sexta, das 08h às 18h; sábados, das 08h às 12h',
          ),
        ],
      },
      {
        question: 'O tempo pode prejudicar o sinal da internet, como em dias de chuva?',
        answer: [
          text(
            'As tempestades geralmente provocam prejuízos, como quedas de árvores e interrupção de energia elétrica. Da mesma forma, o mau tempo também pode danificar equipamentos de transmissão do sinal de internet localizados em regiões vulneráveis às condições climáticas.',
          ),
        ],
      },
      {
        question: 'O que posso fazer se minha conexão não está funcionando?',
        answer: [
          text(
            'Se ocorrer lentidão ou alguma outra dificuldade na conexão, desligue o equipamento da energia elétrica por cerca de 2 minutos.',
          ),
          text(
            'Se o problema persistir, entre em contato com o suporte técnico. Temos profissionais capacitados para ajudar você. Mantenha suas faturas sempre em dia.',
          ),
        ],
      },
      {
        question: 'Meu modem da fibra está com uma luz vermelha piscando sem parar, o que eu faço?',
        answer: [
          text(
            'Antes de tudo, não mexa nos seus equipamentos: a luz vermelha no modem indica que algo ocorreu no fio de fibra óptica. Entre em contato com nosso suporte para mobilizarmos uma equipe e verificar o ocorrido o mais breve possível.',
          ),
          whatsapp('Avisar o suporte', 'Olá! Meu modem está com uma luz vermelha piscando.'),
        ],
      },
      {
        question: 'Meu Wi-Fi não está aparecendo mais, o que posso fazer?',
        answer: [
          text(
            'Primeiro, verifique se o equipamento está bem conectado na energia, pois pode ser mau contato.',
          ),
          text(
            'Se houve um surto de energia ou alguém mexeu nos equipamentos, é possível que o roteador tenha voltado aos padrões de fábrica e precise ser reconfigurado. Nesse caso, entre em contato com nosso suporte.',
          ),
        ],
      },
      {
        question: 'Está com instabilidade? Quais os primeiros passos?',
        answer: [
          text(
            'Antes de tudo, é importante verificar como estão sua conexão Wi-Fi e o seu roteador:',
          ),
          steps(
            'Reinicie o roteador: tire da tomada, aguarde cerca de 30 segundos para ele perder a carga elétrica e ligue novamente. Isso pode resolver 70% dos casos de lentidão.',
            'Fique no mesmo cômodo que o roteador. O Wi-Fi enfraquece com a distância, e os fabricantes só garantem uma conexão de qualidade no mesmo cômodo. Um dispositivo muito distante também atrapalha a conexão de todos que usam aquele Wi-Fi.',
            'Se continuar lento, verifique se algum dispositivo não está consumindo todo o seu plano. Quando o consumo é maior que o plano contratado, a internet fica lenta para todos.',
            'Se você está no mesmo cômodo, é a única pessoa usando a internet e ainda há lentidão, entre em contato com nosso suporte técnico.',
          ),
        ],
      },
      {
        question: 'Como deletar o cache do app?',
        answer: [
          {
            type: 'image',
            src: cacheStep1,
            alt: 'Telas do Android com as opções Configurar e Aplicativos indicadas por setas',
            text: 'Acesse as configurações do Android, deslize a tela até a opção “Dispositivo” e toque em “Aplicativos”.',
          },
          {
            type: 'image',
            src: cacheStep2,
            alt: 'Telas do Android com a escolha do aplicativo e o botão Limpar cache',
            text: 'Selecione o aplicativo do qual você quer apagar o cache e toque em “Limpar cache”. Repita com os demais aplicativos que você utiliza.',
          },
          {
            type: 'image',
            src: cacheStep3,
            alt: 'Telas do Android com o botão Limpar dados e a confirmação com OK',
            text: 'Você também pode tocar em “Limpar dados” para liberar mais espaço. Nesse caso, todas as informações armazenadas pelo aplicativo, como conta, configurações e progresso de jogos, serão apagadas. Toque em “OK” para confirmar.',
          },
        ],
      },
    ],
  },
]

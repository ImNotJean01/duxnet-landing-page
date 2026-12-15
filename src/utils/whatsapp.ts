// Número do WhatsApp da Duxnet: (69) 3341-6060, com o código do Brasil (55)
export const WHATSAPP_NUMBER = '556933416060'

/** Link para abrir a conversa no WhatsApp, já com uma mensagem escrita (opcional). */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

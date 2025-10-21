// WhatsApp integration helper
export function getWhatsAppLink(phone: string, message: string): string {
  // Remove all non-numeric characters from phone
  const cleanPhone = phone.replace(/\D/g, "")

  // Ensure phone has country code (55 for Brazil)
  const fullPhone = cleanPhone.startsWith("55") ? cleanPhone : `55${cleanPhone}`

  // Encode message for URL
  const encodedMessage = encodeURIComponent(message)

  return `https://wa.me/${fullPhone}?text=${encodedMessage}`
}

export function getPaymentWhatsAppMessage(amount: number, dueDate: string, studentName: string): string {
  return `Olá! Sou ${studentName}, aluno da Firemen Cursos.

Gostaria de realizar o pagamento de *R$ ${amount.toFixed(2)}* com vencimento em ${new Date(dueDate).toLocaleDateString("pt-BR")}.

Aguardo informações sobre como proceder com o pagamento.

Obrigado!`
}

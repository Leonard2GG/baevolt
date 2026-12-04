export function waLink(message) {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')

  if (!phoneNumber) {
    throw new Error(
      'VITE_WHATSAPP_NUMBER is missing. Set it in your local .env file.',
    )
  }

  const internationalNumber =
    phoneNumber.length === 8 ? `53${phoneNumber}` : phoneNumber

  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`
}

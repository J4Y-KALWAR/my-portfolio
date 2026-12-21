export function getWhatsAppHref(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  // Default Nepal country code if 10-digit local number
  const normalized = digits.length === 10 ? `977${digits}` : digits;
  const text = encodeURIComponent(
    message || "Hi Ajay, I saw your portfolio and would like to discuss a project."
  );
  return `https://wa.me/${normalized}?text=${text}`;
}

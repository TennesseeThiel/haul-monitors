/** The 10 digits of a US phone number, or null. Area codes never start with 0 or 1. */
export function usPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  return /^[2-9]\d{9}$/.test(digits) ? digits : null;
}

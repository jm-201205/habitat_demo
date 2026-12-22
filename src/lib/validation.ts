export function sanitizeText(input: string): string {
  return input.replace(/[<>]/g, "").trim();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, "");
  return /^\+?[0-9]{7,15}$/.test(cleaned);
}

export function isValidAmount(amount: number): boolean {
  return Number.isFinite(amount) && amount >= 10 && amount <= 10000000;
}

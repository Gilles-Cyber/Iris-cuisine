// Format price in FCFA
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price) + ' FCFA';
}

// Convert Euro prices to FCFA (approximate rate: 1 EUR = 655.957 FCFA)
export function euroToFCFA(euroPrice: number): number {
  return Math.round(euroPrice * 655.957);
}

// Format phone number for Cameroon
export function formatCameroonPhone(phone: string): string {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, '');
  
  // If starts with 237, it's already formatted
  if (digits.startsWith('237')) {
    return '+' + digits;
  }
  
  // If starts with 6, add +237
  if (digits.startsWith('6')) {
    return '+237' + digits;
  }
  
  return phone;
}

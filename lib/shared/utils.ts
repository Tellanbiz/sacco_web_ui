/**
 * Convert UTC date to Kenyan time (EAT - UTC+3)
 */
export function convertToKenyanTime(utcDate: string | Date): Date {
  const date = typeof utcDate === 'string' ? new Date(utcDate) : utcDate;
  return date;
}

/**
 * Format date in Kenyan time
 */
export function formatKenyanDate(
  utcDate: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const date = typeof utcDate === 'string' ? new Date(utcDate) : utcDate;
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  };

  return new Intl.DateTimeFormat('en-KE', defaultOptions).format(date);
}

/**
 * Format date and time in Kenyan time
 */
export function formatKenyanDateTime(utcDate: string | Date): string {
  const date = typeof utcDate === 'string' ? new Date(utcDate) : utcDate;
  
  return new Intl.DateTimeFormat('en-KE', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

/**
 * Format time only in Kenyan time
 */
export function formatKenyanTime(utcDate: string | Date): string {
  const date = typeof utcDate === 'string' ? new Date(utcDate) : utcDate;
  
  return new Intl.DateTimeFormat('en-KE', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

/**
 * Format currency in Kenyan Shillings
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
  }).format(amount);
}

/**
 * Get current date and time in Kenyan time
 */
export function getCurrentKenyanDateTime(): Date {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
}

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

/**
 * Export table data to PDF
 */
export function exportTableToPDF(
  headers: string[],
  data: (string | number)[][],
  filename: string = 'export.pdf',
  title?: string
) {
  // Dynamic import to avoid SSR issues
  Promise.all([
    import('jspdf'),
    import('jspdf-autotable')
  ]).then(([{ jsPDF }, autoTableModule]) => {
    const doc = new jsPDF();

    // Add title if provided
    if (title) {
      doc.setFontSize(16);
      doc.text(title, 14, 20);
      doc.setFontSize(12);
    }

    // Add table using autoTable function
    const autoTable = (autoTableModule as any).default || (autoTableModule as any);
    if (typeof autoTable === 'function') {
      autoTable(doc, {
        head: [headers],
        body: data,
        startY: title ? 30 : 20,
        styles: {
          fontSize: 8,
          cellPadding: 3,
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold',
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { top: title ? 35 : 25 },
      });
    } else {
      // Fallback to prototype method
      (doc as any).autoTable({
        head: [headers],
        body: data,
        startY: title ? 30 : 20,
        styles: {
          fontSize: 8,
          cellPadding: 3,
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold',
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { top: title ? 35 : 25 },
      });
    }

    // Save the PDF
    doc.save(filename);
  }).catch((error) => {
    console.error('Failed to load PDF libraries:', error);
  });
}

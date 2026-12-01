import type { Currency } from '../tape.tsx';

export function formatCurrency (amount: number, currency: Currency = 'EUR' ): string {
   return new Intl.NumberFormat('de-DE', {style: 'currency', currency}).format(amount)
}

export function formatDate (dateString: string): string {
    const date = new Date (dateString) 
    if (Number.isNaN(date.getTime())) {
        return dateString || "-"
    }
    return new Intl.DateTimeFormat('de-DE', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'}).format(date)
}
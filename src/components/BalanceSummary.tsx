import type { Currency, Transaction} from '../tape'
import {formatCurrency} from '../utils/formaters'
import { useState } from 'react'
interface BalanceSummaryProps {
    transactions: Transaction[]; 
}

// curency
export const exchangeRates: Record<Currency, number> = {
    EUR: 1,
    USD: 0.91,
    UAH: 0.022,
  };

function BalanceSummary({transactions }:BalanceSummaryProps) { 
    // Kontostand
    // auswahl der währung
    const [baseCurrency, setBaseCurrency] = useState<Currency>('EUR');

  const totalBalanceInEUR = transactions.reduce((acc, tx) => {
    const rate = exchangeRates[tx.currency || 'EUR'] || 1;
    const amountInEUR = tx.amount * rate;
    return tx.type === 'income' ? acc + amountInEUR : acc - amountInEUR;
    }, 0);
    
    const incomeBalance = transactions.reduce((acc, tx) => {
    const rate = exchangeRates[tx.currency || 'EUR'] || 1;
    const amountInEUR = tx.amount * rate; 
    return tx.type === 'income' ? acc + amountInEUR : acc
    }, 0);

    const expense = transactions.reduce((acc, tx) => {
    const rate = exchangeRates[tx.currency || 'EUR'] || 1;
    const amountInEUR = tx.amount * rate; 
    return tx.type === 'expense' ? acc + amountInEUR : acc
    }, 0);
    
    

    return (
        <div className='BalanceSummary'>       
            <div className='TotalBalance'>  
                <select className='wahl-währung' value={baseCurrency} onChange={(event) => setBaseCurrency(event.target.value as Currency)}> 
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                    <option value="UAH">UAH</option>
                </select>
                <h1 > Total Balance <span>{formatCurrency(totalBalanceInEUR / exchangeRates[baseCurrency], baseCurrency)}</span></h1>
            </div>
            
            <div className='IuE_Card' > 
                <h2 className='Income'>Income <span>{formatCurrency(incomeBalance / exchangeRates[baseCurrency], baseCurrency)}</span></h2>
                <h2 className='Expens'>Expense <span>{formatCurrency(expense / exchangeRates[baseCurrency], baseCurrency)}</span></h2>
            </div>
        </div>
    )
}

export default BalanceSummary
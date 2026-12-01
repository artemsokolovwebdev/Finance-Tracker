import type { Currency, Transaction} from '../tape'
import {formatCurrency} from '../utils/formaters'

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
    return tx.type === 'expense' ? acc - amountInEUR : acc
    }, 0);
    
    

    return (
        <div className='BalanceSummary'> 
            <div className='TotalBalance'>  
                <h1 > Total Balance <span>{formatCurrency(totalBalanceInEUR, 'EUR')}</span></h1>
            </div>
            <div className='IuE_Card' > 
                <h2 className='Income'>Income <span>{formatCurrency(incomeBalance, 'EUR')}</span></h2>
                <h2 className='Expens'>Expense <span>{formatCurrency(expense, 'EUR')}</span></h2>
            </div>
        </div>
    )
}

export default BalanceSummary
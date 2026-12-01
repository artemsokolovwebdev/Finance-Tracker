
import type { Transaction, } from '../tape';
import { useState, type FormEvent} from 'react';
import type { Currency } from '../tape';
import type { TransactionType } from '../tape';


interface TransactionsProps {
    onAddTransaction: (transaction: Transaction) => void;
}

// tag
function todayDate () {
        return new Date().toISOString().split('T')[0];
    }

    const categories: Record<TransactionType, string[]> = {
    income: ['Salary', 'Freelance', 'Gift', 'Other'],
    expense: ['Food', 'Transport', 'Rent', 'Entertainment', 'Other'],
    }

function Transactions ({ onAddTransaction, }: TransactionsProps) {
const [error, setError] = useState("");

    const [formData, setFormData] = useState< Omit<Transaction, 'id' | 'amount' > & { amount: string }> ({
        amount: '',
        type: 'income',
        category: '',
        date: todayDate(),
        transaction: '',
        currency: 'EUR'
});

function handleSubmit (event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericAmount = Number(formData.amount);

    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
        setError('Please enter a valid amount greater than 0');
        return;
    }   
        if (!formData.transaction.trim() || !formData.category.trim() || !formData.date.trim()) {
        setError('Please fill in all fields');
        return;
        } 
            
        
        setError('');
    const newTransaction: Transaction = { ...formData, id: crypto.randomUUID(), amount:  numericAmount, transaction: formData.transaction.trim(), category: formData.category.trim(), date: formData.date.trim() };
    onAddTransaction(newTransaction);
    setFormData({
        amount: '',
        type: 'income',
        category: '',
        date: todayDate(),
        transaction: '',
        currency: 'EUR'
    });
    
}

    
    return (
        <form className="transactions_Form" onSubmit={handleSubmit}> 
            <select className="input"
            value={formData.type} 
            onChange={(event) => setFormData({...formData, type: event.target.value as TransactionType, category:""})}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>
            <select 
            className="input" 
            value ={formData.category}
            onChange={(event) => setFormData({...formData, category: event.target.value})}>
                <option value=""> Select category</option>
                {categories[formData.type].map((categories) =>(
                    <option key={categories} value={categories}> {categories} </option>

                ))}
            </select>
            <input 
            className="input" 
            type="number" 
            placeholder="Enter amount"
            value ={formData.amount}
            onChange={(event) => setFormData({...formData, amount: (event.target.value)})}
             />
            <select 
            className="input"
            value={formData.currency} 
            onChange={(event) => setFormData({...formData, currency: event.target.value as Currency})}> 
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="UAH">UAH</option>
            </select>
            <input 
            className="input" 
            type="text" 
            placeholder="Enter transaction"
            value ={formData.transaction}
            onChange={(event) => setFormData({...formData, transaction: event.target.value, })}
             />
            <input 
            className="input" 
            type="date" 
            placeholder="Enter date"
            value ={formData.date}
            onChange={(event) => setFormData({...formData, date: event.target.value})}
             />
            {error && <span className="error">{error}</span>} 
             <button className="btn-trans" >Add Transaction</button>
        </form>
    )
}

export default Transactions; 
import type { Transaction, TransactionType } from '../tape.tsx'
import { useState } from 'react';
import {formatDate, formatCurrency} from '../utils/formaters.ts'

interface TransactionListProps {
  transactions: Transaction[];
  deleteTransaction: (id: string) => void;
}

function TransactionList({ transactions,  deleteTransaction }: TransactionListProps) {
 const [searchQuery, setSearchQuery] = useState('')
 const [filterType, setFilterType] = useState<'all' | TransactionType>('all') 
 
  const filteredTransactions = transactions.filter((tx)=> {
    if (filterType!== 'all' && tx.type !== filterType ) {
      return(false)
    } if (! tx.transaction.toLowerCase().includes(searchQuery.trim().toLowerCase())) {
      return(false)
    }  
      return(true)
    

 })
    return ( 
      
  <div> 
    
      <div className="transaction-list"> 
                <h2 className='Tran_h1'>Transactions</h2>
        <div className="filters" >
        <input
        value={searchQuery} 
        type='text'
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder='Search transactions'> 
        </input>
        <select value={filterType}
        onChange={(event) => setFilterType(event.target.value as 'all' | TransactionType)}> 
          <option value="income"> Income </option>
          <option value="expense"> Expense  </option>
          <option value="all"> All </option>

        </select>
        </div>
        {filteredTransactions.map((transaction) => ( 
          <div key={transaction.id} className="transaction-item">
            <span> {transaction.transaction} </span>
            <span> {formatCurrency (transaction.amount,transaction.currency)} </span>
            <span> {transaction.category} </span>
            <span> {formatDate (transaction.date)} </span>
            <span> {transaction.type} </span>
            <button className='btn_del'type="button" onClick={() => deleteTransaction(transaction.id)}>Delete</button>
          </div>
        ))}
      </div>


    </div>
  )
}

  export default TransactionList;
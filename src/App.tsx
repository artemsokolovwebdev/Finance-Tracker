import type { Transaction } from './tape.tsx'
import { useLocalStorage } from './components/useLocalStorage.ts'
import TransactionList from './components/TransactionList.tsx'
import TransactionForm from './components/TransactionForm.tsx'
import BalanceSummary from './components/BalanceSummary.tsx'
import {  Routes, Route, NavLink, } from 'react-router-dom';
import Analytics from "./components/Analytics.tsx"
import logo from './assets/Element 2.png'

function App() {
// speichern der Transaktionen im localStorage verwenden von useState mit einer Funktion, um den initialen Wert zu setzen
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  
// Funktion zum Hinzufügen einer neuen Transaktion
function addTransaction(transaction: Transaction) { 
  setTransactions((prev) => [...prev, transaction]);
}
  


// deleteTransaction function um das transaction bei id zu löschen  
function deleteTransaction(id: string) { 
  setTransactions((prev) => prev.filter(transaction => transaction.id !== id));

}

  return ( 
      
  <div className='App-layout'> 
    <aside className='side'>
        <img src='./assets/Element 2.png' alt='Logo' style={{ width: '100%' }} />

      <nav className='side-nav'> 
        <NavLink to="/" end> Dashboard</NavLink>
        <NavLink to="analytics">Analytics</NavLink>
        <NavLink to="history" >History </NavLink> 
        
       </nav>
    </aside>

<main className='main-content'> 
  <Routes>
    <Route path='/' element={
        <>
          <BalanceSummary transactions={transactions} />
          <TransactionForm onAddTransaction={addTransaction}/> 
          <TransactionList  transactions={transactions.slice(-5).reverse()} deleteTransaction={deleteTransaction}/>
        </>
      }>
    </Route>   

    <Route path='/history' element={
          <TransactionList 
          transactions={transactions.slice().reverse()}  
          deleteTransaction={deleteTransaction}/>
      }>
    </Route>   

    <Route path='/analytics' element={
        
          <Analytics 
          transactions={transactions}  
          />
      }>
    </Route>   
           
  </Routes>
</main>

    </div>
  )
  
    
      
  
}

export default App

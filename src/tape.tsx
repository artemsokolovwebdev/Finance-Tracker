export type TransactionType = 'income' | 'expense';
export type Currency = 'USD' | 'EUR' | 'UAH'; ; 

interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  transaction: string;
  currency: Currency;
}
export interface TransactionCategory  {
  Salary: string
  Freelance: string 
  Other: string
  Food: string
  Transport:string
  Rent:string
  Entertainment:string
}


export type {Transaction}
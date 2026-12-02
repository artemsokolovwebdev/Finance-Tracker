import type { Transaction} from '../tape'
import {exchangeRates} from './BalanceSummary.tsx'
import {ResponsiveContainer, PieChart,Pie, Cell, Tooltip, Legend} from "recharts"

const COLORS = ['#16a34a', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6'];
interface AnalyticsProps {
    transactions: Transaction[];
}

function Analytics ({transactions}: AnalyticsProps) {
    //nehme nur expense 
    const expenses = transactions.filter((tx) => tx.type === 'expense')
    // für plus 
    const income = transactions.filter((tx) => tx.type === 'income')
    // analytik mathe
    const total = expenses.reduce<Record <string, number >> ((acc, tx) => {
    const rate = exchangeRates[tx.currency || 'EUR'] || 1;        
    const amountInEUR = tx.amount * rate;
        acc[tx.category] = (acc[tx.category] || 0) + amountInEUR ;
        return acc 
    }, {});
    // income analytik 
    const totalIncome = income.reduce<Record <string, number >> ((acc, tx) => {
    const rate = exchangeRates[tx.currency || 'EUR'] || 1;        
    const amountInEUR = tx.amount * rate;
        acc[tx.category] = (acc[tx.category] || 0) + amountInEUR ;
        return acc 
    }, {});
    // machen objekt in array 
    const chartData = Object.entries(total).map(([name, value]) => ({
        name,
        value: Number(value.toFixed(2))

    }))
    
    // objekt income 
    const incomeData = Object.entries(totalIncome).map(([name, value]) => ({
        name,
        value: Number(value.toFixed(2))

    }))
    

    return (
    <div className='analytics'> 
        <h3> Expenses </h3>
        { chartData.length === 0 ? (
            <p className='error'>No expense data available</p>
        ) :  ( 
        <ResponsiveContainer width="100%" height={300}>
        <PieChart>
        <Pie
        data={chartData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        innerRadius={60}
        outerRadius={100}
        paddingAngle={3}
         >
      {chartData.map((entry, index) => (
        <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
      ))}
        </Pie>
        <Tooltip />
        <Legend />
        </PieChart>
        </ResponsiveContainer>
        )}

         <h3>Income</h3>
         { incomeData.length === 0 ? (
            <p className='error'>No income data available</p>
        ) :  (
        <ResponsiveContainer width="100%" height={300}>
        <PieChart>
        <Pie
        data={incomeData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        innerRadius={60}
        outerRadius={100}
        paddingAngle={3}
         >
      {incomeData.map((entry, index) => (
        <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
      ))}
        </Pie>
        <Tooltip />
        <Legend />
        </PieChart>
        </ResponsiveContainer>
        )}
    </div>
    )
    
}

export default Analytics
import React from 'react'

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts"
import { useExpense } from '../../context/ExpenseContext'

const ExpenseLineChart = () => {

    const { lineData } = useExpense();
    console.log("pie", lineData)

  return (
    <ResponsiveContainer width="100%" height={200}>
        <LineChart data={lineData}
        margin={{
                top: 10,
                bottom: 10,
            }}>
            <CartesianGrid strokeDasharray="3 3"/>

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />
            
            <Legend />

            <Line
            type="monotone"
            dataKey="income"
            stroke="#00C49F"
            strokeWidth={3}
            />

            <Line
            type="monotone"
            dataKey="expense"
            stroke="#FF8042"
            strokeWidth={3}
            />
        </LineChart>
    </ResponsiveContainer>
  )
}

export default ExpenseLineChart
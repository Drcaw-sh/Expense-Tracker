import React from 'react'

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { useExpense } from '../../context/ExpenseContext';

const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#AF19FF"
];

const ExpensePieChart= () => {

    const { pieData } = useExpense();

  return (
    <ResponsiveContainer width="100%" height={300}
    className={StyleSheet.pieChart}>
        <PieChart>
            <Pie
            data={pieData}
            margin={{
                top: 10,
                bottom: 10,
            }}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label>
                {pieData.map((entry, index) => (
                    <Cell 
                    key={index}
                    fill={COLORS[index % COLORS.length]}/>
                ))}
            </Pie>

            <Tooltip />
            <Legend />
        </PieChart>
    </ResponsiveContainer>
  )
}

export default ExpensePieChart 
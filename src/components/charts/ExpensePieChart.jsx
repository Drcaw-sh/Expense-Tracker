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
   "#00E5A8",
   "#FF5C7A",
   "#5B8DEF",
   "#7C4DFF",
   "#FFB547",
   "#38BDF8"
];

const ExpensePieChart= () => {

    const { pieData } = useExpense();

  return (
    <ResponsiveContainer width="80%" height={300}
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
import {LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer,
} from "recharts";
function MonthlyChart({ expenses }) {
const monthlyData = {};

expenses.forEach((expense) => {
  const month = new Date(expense.date).toLocaleString("default", {
    month: "short",
    year: "numeric",
  });

  if (!monthlyData[month]) {
    monthlyData[month] = 0;
  }

  monthlyData[month] += expense.amount;
});
const data = Object.keys(monthlyData).map((month) => ({
  month,
  total: monthlyData[month],
}));
return (
  <div style={{ width: "100%", height: 350 }}>
    <ResponsiveContainer>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="total"
          stroke="#8884d8"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);
}

export default MonthlyChart;
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function ExpenseChart({ expenses }) {
  if (!expenses || expenses.length === 0) {
    return <p>No data to show chart 📊</p>;
  }

  // Group by category
  const dataMap = {};

  expenses.forEach((expense) => {
    if (!dataMap[expense.category]) {
      dataMap[expense.category] = 0;
    }
    dataMap[expense.category] += expense.amount;
  });

  const data = Object.keys(dataMap).map((key) => ({
    name: key,
    value: dataMap[key],
  }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#ff6b6b"];

  return (
    <div style={{ width: "100%", padding: "20px" }}>
      
      {/* ---------------- PIE CHART ---------------- */}
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* ---------------- BAR CHART ---------------- */}
      <div style={{ width: "100%", height: 300, marginTop: 40 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseChart;
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Card from "./Card";

const LineChartComponent = ({ title, data, dataKey, color = "#0bf" }) => {
  return (
    <Card title={title}>
      <div className="h-64 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis stroke="#64748b" tick={{ fill: "#64748b" }} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: "#ffffff", borderColor: "#1e293b", borderRadius: "0.5rem" }} 
              itemStyle={{ color: "#1e293b" }}
            />
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={3} 
              dot={{ fill: color, strokeWidth: 2, r: 4 }} 
              activeDot={{ r: 6, fill: "#fff", stroke: color }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
export default LineChartComponent;

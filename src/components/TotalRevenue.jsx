import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './ChartCard.css';

const data = [
  { day: 'Monday', online: 12000, offline: 8000 },
  { day: 'Tuesday', online: 18000, offline: 14000 },
  { day: 'Wednesday', online: 9000, offline: 22000 },
  { day: 'Thursday', online: 15000, offline: 10000 },
  { day: 'Friday', online: 11000, offline: 7000 },
  { day: 'Saturday', online: 16000, offline: 11000 },
  { day: 'Sunday', online: 22000, offline: 6000 },
];

export default function TotalRevenue() {
  return (
    <div className="chart-card" style={{ flex: 1 }}>
      <h2 className="section-title" style={{ marginBottom: 16 }}>Total Revenue</h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }} barCategoryGap="30%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
          <Tooltip formatter={v => `$${(v / 1000).toFixed(0)}k`} contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
          <Bar dataKey="online" name="Online Sales" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          <Bar dataKey="offline" name="Offline Sales" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

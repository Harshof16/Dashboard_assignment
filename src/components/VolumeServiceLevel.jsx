import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import './ChartCard.css';

const data = [
  { name: 'Jan', volume: 80, services: 55 },
  { name: 'Feb', volume: 65, services: 45 },
  { name: 'Mar', volume: 90, services: 60 },
  { name: 'Apr', volume: 50, services: 70 },
  { name: 'May', volume: 75, services: 50 },
  { name: 'Jun', volume: 85, services: 65 },
  { name: 'Jul', volume: 60, services: 80 },
];

export default function VolumeServiceLevel() {
  return (
    <div className="chart-card">
      <h2 className="section-title" style={{ marginBottom: 16 }}>Volume vs Service Level</h2>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -25, bottom: 0 }} barCategoryGap="30%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
          <Bar dataKey="volume" name="Volume" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          <Bar dataKey="services" name="Services" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

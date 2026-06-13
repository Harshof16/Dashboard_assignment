import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './ChartCard.css';

const data = [
  { month: 'Jan', loyal: 310, new: 290, unique: 250 },
  { month: 'Feb', loyal: 280, new: 260, unique: 290 },
  { month: 'Mar', loyal: 250, new: 230, unique: 310 },
  { month: 'Apr', loyal: 260, new: 250, unique: 270 },
  { month: 'May', loyal: 300, new: 310, unique: 240 },
  { month: 'Jun', loyal: 340, new: 290, unique: 200 },
  { month: 'Jul', loyal: 320, new: 370, unique: 180 },
  { month: 'Aug', loyal: 280, new: 340, unique: 210 },
  { month: 'Sept', loyal: 260, new: 310, unique: 240 },
  { month: 'Oct', loyal: 240, new: 280, unique: 260 },
  { month: 'Nov', loyal: 220, new: 250, unique: 280 },
  { month: 'Dec', loyal: 200, new: 220, unique: 300 },
];

export default function VisitorInsights() {
  return (
    <div className="chart-card">
      <h2 className="section-title">Visitor Insights</h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
          <Line type="monotone" dataKey="loyal" name="Loyal Customers" stroke="#7c3aed" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="new" name="New Customers" stroke="#ef4444" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="unique" name="Unique Customers" stroke="#10b981" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

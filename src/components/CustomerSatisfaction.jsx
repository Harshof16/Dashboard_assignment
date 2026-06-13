import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import './ChartCard.css';
import './CustomerSatisfaction.css';

const data = [
  { month: 'Jan', last: 3200, current: 2800 },
  { month: 'Feb', last: 2900, current: 3100 },
  { month: 'Mar', last: 3400, current: 2600 },
  { month: 'Apr', last: 3000, current: 3500 },
  { month: 'May', last: 2800, current: 3800 },
  { month: 'Jun', last: 3004, current: 4504 },
];

export default function CustomerSatisfaction() {
  return (
    <div className="chart-card">
      <h2 className="section-title" style={{ marginBottom: 12 }}>Customer Satisfaction</h2>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -30, bottom: 0 }}>
          <defs>
            <linearGradient id="gradLast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradCurrent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          <Area type="monotone" dataKey="last" name="Last Month" stroke="#4f46e5" strokeWidth={2} fill="url(#gradLast)" dot={{ r: 3, fill: '#4f46e5' }} />
          <Area type="monotone" dataKey="current" name="This Month" stroke="#10b981" strokeWidth={2} fill="url(#gradCurrent)" dot={{ r: 3, fill: '#10b981' }} />
        </AreaChart>
      </ResponsiveContainer>
      <div className="satisfaction-footer">
        <div className="sat-stat">
          <span className="sat-dot" style={{ background: '#4f46e5' }} />
          Last Month
          <strong>$3,004</strong>
        </div>
        <div className="sat-stat">
          <span className="sat-dot" style={{ background: '#10b981' }} />
          This Month
          <strong>$4,504</strong>
        </div>
      </div>
    </div>
  );
}

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { Home, ShoppingBag } from 'lucide-react';
import './ChartCard.css';
import './TargetVsReality.css';

const data = [
  { month: 'Jan', reality: 8000, target: 12000 },
  { month: 'Feb', reality: 11000, target: 9000 },
  { month: 'Mar', reality: 9500, target: 13000 },
  { month: 'Apr', reality: 12000, target: 10000 },
  { month: 'May', reality: 10000, target: 14000 },
  { month: 'June', reality: 13000, target: 11000 },
  { month: 'July', reality: 8823, target: 12122 },
];

export default function TargetVsReality() {
  return (
    <div className="chart-card">
      <h2 className="section-title" style={{ marginBottom: 12 }}>Target vs Reality</h2>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -25, bottom: 0 }} barCategoryGap="35%" barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
          <Tooltip formatter={v => v.toLocaleString()} contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          <Bar dataKey="reality" name="Reality Sales" fill="#10b981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="target" name="Target Sales" fill="#f59e0b" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="tvr-footer">
        <div className="tvr-item">
          <div className="tvr-icon" style={{ background: '#f0fdf4' }}>
            <Home size={14} color="#10b981" />
          </div>
          <div>
            <p className="tvr-label">Reality Sales <span style={{ color: '#9ca3af', fontWeight: 400 }}>Global</span></p>
          </div>
          <span className="tvr-value" style={{ color: '#10b981' }}>8,823</span>
        </div>
        <div className="tvr-item">
          <div className="tvr-icon" style={{ background: '#fffbeb' }}>
            <ShoppingBag size={14} color="#f59e0b" />
          </div>
          <div>
            <p className="tvr-label">Target Sales <span style={{ color: '#9ca3af', fontWeight: 400 }}>Commercial</span></p>
          </div>
          <span className="tvr-value" style={{ color: '#f59e0b' }}>12,122</span>
        </div>
      </div>
    </div>
  );
}

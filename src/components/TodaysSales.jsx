import { Upload, Grid, Users, CheckCircle, UserPlus } from 'lucide-react';
import './TodaysSales.css';

const cards = [
  {
    icon: Grid,
    value: '$1k',
    label: 'Total Sales',
    change: '+8% from yesterday',
    positive: true,
    bg: '#fff0f3',
    iconBg: '#ff6b8a',
  },
  {
    icon: Users,
    value: '300',
    label: 'Total Order',
    change: '+5% from yesterday',
    positive: true,
    bg: '#fff8ec',
    iconBg: '#ffa94d',
  },
  {
    icon: CheckCircle,
    value: '5',
    label: 'Product Sold',
    change: '+1.2% from yesterday',
    positive: true,
    bg: '#f0fff4',
    iconBg: '#51cf66',
  },
  {
    icon: UserPlus,
    value: '8',
    label: 'New Customers',
    change: '0.5% from yesterday',
    positive: false,
    bg: '#f3f0ff',
    iconBg: '#845ef7',
  },
];

export default function TodaysSales() {
  return (
    <div className="todays-sales card">
      <div className="sales-header">
        <div>
          <h2 className="section-title">Today's Sales</h2>
          <p className="section-sub">Sales Summary</p>
        </div>
        <button className="export-btn">
          <Upload size={14} />
          Export
        </button>
      </div>
      <div className="sales-cards">
        {cards.map(({ icon: Icon, value, label, change, positive, bg, iconBg }) => (
          <div key={label} className="stat-card" style={{ background: bg }}>
            <div className="stat-icon" style={{ background: iconBg }}>
              <Icon size={16} color="#fff" />
            </div>
            <p className="stat-value">{value}</p>
            <p className="stat-label">{label}</p>
            <p className={`stat-change ${positive ? 'positive' : 'negative'}`}>{change}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

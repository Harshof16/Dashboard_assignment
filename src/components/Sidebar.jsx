import {
  LayoutDashboard,
  BarChart2,
  ShoppingCart,
  Package,
  TrendingUp,
  MessageSquare,
  Settings,
  LogOut,
  Zap,
  Users,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', page: 'Dashboard' },
  { icon: Users,           label: 'Users',     page: 'Users' },
  { icon: BarChart2,       label: 'Leaderboard' },
  { icon: ShoppingCart,    label: 'Order' },
  { icon: Package,         label: 'Products' },
  { icon: TrendingUp,      label: 'Sales Report' },
  { icon: MessageSquare,   label: 'Messages' },
  { icon: Settings,        label: 'Settings' },
  { icon: LogOut,          label: 'Sign Out' },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Zap size={18} color="#fff" />
        </div>
        <span className="logo-text">Dabang</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ icon: Icon, label, page }) => {
          const isActive = activePage === (page ?? label);
          return (
            <a
              key={label}
              href="#"
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={e => {
                e.preventDefault();
                if (page) onNavigate(page);
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-promo">
        <div className="promo-icon">
          <Zap size={22} color="#fff" />
        </div>
        <p className="promo-title">Dabang Pro</p>
        <p className="promo-desc">Get access to all features on tetumbas</p>
        <button className="promo-btn">Get Pro</button>
      </div>
    </aside>
  );
}

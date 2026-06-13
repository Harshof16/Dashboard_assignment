import { Bell, Search, ChevronDown } from 'lucide-react';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Dashboard</h1>

      <div className="header-search">
        <Search size={16} className="search-icon" />
        <input type="text" placeholder="Search here..." />
      </div>

      <div className="header-right">
        <div className="lang-selector">
          <span className="flag">🇺🇸</span>
          <span>Eng (US)</span>
          <ChevronDown size={14} />
        </div>

        <div className="notif-btn">
          <Bell size={20} color="#555" />
          <span className="notif-dot" />
        </div>

        <div className="user-profile">
          <img
            src="https://i.pravatar.cc/36?img=12"
            alt="avatar"
            className="avatar"
          />
          <div className="user-info">
            <span className="user-name">Musfiq</span>
            <span className="user-role">Admin</span>
          </div>
          <ChevronDown size={14} color="#888" />
        </div>
      </div>
    </header>
  );
}

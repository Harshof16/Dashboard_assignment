import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import UsersTable from './components/UsersTable';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      {activePage === 'Users' ? <UsersTable /> : <Dashboard />}
    </div>
  );
}

export default App;

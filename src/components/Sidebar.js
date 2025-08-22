import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const { role } = user;

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul>
          <li><NavLink to="/">Dashboard</NavLink></li>
          {(role === 'Admin' || role === 'Logistics Officer') && (
            <li><NavLink to="/purchases">Purchases</NavLink></li>
          )}
          {(role === 'Admin' || role === 'Logistics Officer' || role === 'Base Commander') && (
            <li><NavLink to="/transfers">Transfers</NavLink></li>
          )}
          {(role === 'Admin' || role === 'Base Commander') && (
            <li><NavLink to="/assignments">Assignments & Expenditures</NavLink></li>
          )}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

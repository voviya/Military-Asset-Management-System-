import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, setUser } = useAuth();
  const changeRole = () => {
    const roles = ['Admin', 'Base Commander', 'Logistics Officer'];
    const currentIndex = roles.indexOf(user.role);
    const nextIndex = (currentIndex + 1) % roles.length;
    setUser({ role: roles[nextIndex] });
  };

  return (
    <header className="header">
      <h1>Military Asset Management</h1>
      <div className="user-info">
        <span>Role: {user.role}</span>
        <button onClick={changeRole}>Change Role (Demo)</button>
      </div>
    </header>
  );
};

export default Header;

import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, setUser } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const roles = ['Admin', 'Base Commander', 'Logistics Officer'];
  
  const changeRole = (role) => {
    setUser({ ...user, role });
    setDropdownOpen(false);
  };
  
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <div className="header-logo">
        <h1>Military Asset Management</h1>
      </div>
      
      <div className="user-info" ref={dropdownRef}>
        <div className="user-avatar">
          <img src={user.avatar} alt={user.name} onError={(e) => {
            e.target.src = 'https://via.placeholder.com/40/1a3353/ffffff?text=' + user.name.split(' ').map(n => n[0]).join('');
          }} />
        </div>
        <div className="user-details">
          <span className="user-name">{user.name}</span>
          <span className="user-unit">{user.unit || 'Asset Management Command'}</span>
          <div className="role-selector" onClick={() => setDropdownOpen(!dropdownOpen)}>
            <span className="current-role">{user.role} <i className="dropdown-arrow">▼</i></span>
            
            {dropdownOpen && (
              <div className="role-dropdown">
                <div className="profile-info">
                  <div className="profile-detail">
                    <strong>Email:</strong> {user.email || 'N/A'}
                  </div>
                  <div className="profile-detail">
                    <strong>Clearance:</strong> {user.clearanceLevel || 'N/A'}
                  </div>
                  <hr />
                </div>
                {roles.map(role => (
                  <div 
                    key={role} 
                    className={`role-option ${role === user.role ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      changeRole(role);
                    }}
                  >
                    {role}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

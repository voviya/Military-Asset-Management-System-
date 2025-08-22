import React from 'react';

const DashboardCard = ({ title, value, isLink, onValueClick }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div 
        className={`value ${isLink ? 'net-movement-link' : ''}`}
        onClick={isLink ? onValueClick : null}
      >
        {value}
      </div>
    </div>
  );
};

export default DashboardCard;

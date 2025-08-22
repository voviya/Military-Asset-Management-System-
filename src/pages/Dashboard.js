import React, { useState } from 'react';
import DashboardCard from '../components/DashboardCard';
import NetMovementModal from '../components/NetMovementModal';

const Dashboard = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  return (
    <div>
      <h2 className="page-header">Dashboard</h2>
      <div className="dashboard-filters">
        <select name="date-filter">
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
        </select>
        <select name="base-filter">
          <option>All Bases</option>
          <option>Base Alpha</option>
          <option>Base Bravo</option>
        </select>
        <select name="equipment-filter">
          <option>All Equipment</option>
          <option>Vehicles</option>
          <option>Weapons</option>
          <option>Ammunition</option>
        </select>
      </div>
      <div className="dashboard-metrics">
        <DashboardCard title="Opening Balance" value="15,000" />
        <DashboardCard title="Closing Balance" value="18,500" />
        <DashboardCard title="Net Movement" value="+3,500" isLink onValueClick={handleOpenModal} />
        <DashboardCard title="Assigned" value="1,200" />
        <DashboardCard title="Expended" value="450" />
      </div>
      {isModalOpen && <NetMovementModal onClose={handleCloseModal} />}
    </div>
  );
};

export default Dashboard;

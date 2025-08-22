import React, { useState, useEffect } from 'react';
import DashboardCard from '../components/DashboardCard';
import DashboardChart from '../components/DashboardChart';
import NetMovementModal from '../components/NetMovementModal';
import { getAssetTypes, getBases, getDashboardMetrics } from '../services/apiService';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Dashboard = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [metrics, setMetrics] = useState({
    openingBalance: 0,
    closingBalance: 0,
    netMovement: 0,
    assigned: 0,
    expended: 0,
    purchases: 0,
    transfersIn: 0,
    transfersOut: 0
  });
  
  const [filters, setFilters] = useState({
    timeframe: '30',
    baseId: null,
    assetTypeId: null
  });
  
  const [bases, setBases] = useState([]);
  const [assetTypes, setAssetTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [basesData, assetTypesData] = await Promise.all([
          getBases(),
          getAssetTypes()
        ]);
        
        setBases(basesData);
        setAssetTypes(assetTypesData);
        
        await loadMetrics({
          timeframe: '30',
          baseId: null,
          assetTypeId: null
        });
        
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
    
    if (!sessionStorage.getItem('welcomeShown')) {
      toast.info('Welcome to the Military Asset Management Dashboard!');
      sessionStorage.setItem('welcomeShown', 'true');
    }
  }, []);
  
  const loadMetrics = async (currentFilters) => {
    setLoading(true);
    try {
      const endDate = new Date().toISOString().split('T')[0];
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - parseInt(currentFilters.timeframe));
      
      const filterParams = {
        startDate: startDate.toISOString().split('T')[0],
        endDate,
        baseId: currentFilters.baseId ? parseInt(currentFilters.baseId) : null,
        assetTypeId: currentFilters.assetTypeId ? parseInt(currentFilters.assetTypeId) : null
      };
      
      const metricsData = await getDashboardMetrics(filterParams);
      setMetrics(metricsData);
    } catch (error) {
      console.error('Failed to load metrics:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newValue = value === '' ? null : value;
    const updatedFilters = { ...filters, [name]: newValue };
    setFilters(updatedFilters);
    loadMetrics(updatedFilters);
  };

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  return (
    <div>
      <ToastContainer position="top-right" autoClose={5000} />
      <h2 className="page-header">Dashboard</h2>
      <div className="dashboard-filters">
        <select 
          name="timeframe" 
          value={filters.timeframe} 
          onChange={handleFilterChange}
        >
          <option value="30">Last 30 Days</option>
          <option value="90">Last 90 Days</option>
          <option value="180">Last 180 Days</option>
          <option value="365">Last 365 Days</option>
        </select>
        
        <select 
          name="baseId" 
          value={filters.baseId || ''} 
          onChange={handleFilterChange}
        >
          <option value="">All Bases</option>
          {bases.map(base => (
            <option key={base.id} value={base.id}>{base.name}</option>
          ))}
        </select>
        
        <select 
          name="assetTypeId" 
          value={filters.assetTypeId || ''} 
          onChange={handleFilterChange}
        >
          <option value="">All Equipment</option>
          {assetTypes.map(type => (
            <option key={type.id} value={type.id}>{type.name}</option>
          ))}
        </select>
      </div>
      
      {loading ? (
        <div className="loading">
          <i className="fas fa-spinner fa-spin"></i> Loading dashboard data...
        </div>
      ) : (
        <>
          <div className="dashboard-metrics">
           
            { [
                { title: "Opening Balance", value: metrics.openingBalance.toLocaleString() },
                { title: "Closing Balance", value: metrics.closingBalance.toLocaleString() },
                { 
                  title: "Net Movement", 
                  value: metrics.netMovement > 0 ? `+${metrics.netMovement.toLocaleString()}` : metrics.netMovement.toLocaleString(),
                  isLink: true,
                  onValueClick: handleOpenModal
                },
                { title: "Assigned", value: metrics.assigned.toLocaleString() },
                { title: "Expended", value: metrics.expended.toLocaleString() }
              ].map((card, index) => (
                <DashboardCard 
                  key={index}
                  title={card.title} 
                  value={card.value}
                  isLink={card.isLink}
                  onValueClick={card.onValueClick}
                />
              )) }
          </div>

          <DashboardChart metrics={metrics} />
        </>
      )}
      
      {isModalOpen && (
        <NetMovementModal 
          onClose={handleCloseModal} 
          purchases={metrics.purchases}
          transfersIn={metrics.transfersIn}
          transfersOut={metrics.transfersOut}
          netMovement={metrics.netMovement}
        />
      )}
    </div>
  );
};

export default Dashboard;

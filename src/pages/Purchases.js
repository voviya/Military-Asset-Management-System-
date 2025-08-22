import React, { useState, useEffect } from 'react';
import { getAssetTypes, getBases, getPurchases, createPurchase } from '../services/apiService';

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [bases, setBases] = useState([]);
  const [assetTypes, setAssetTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    baseId: '',
    assetTypeId: ''
  });
  
  const [newPurchase, setNewPurchase] = useState({
    baseId: '',
    assetTypeId: '',
    quantity: '',
    cost: '',
    date: new Date().toISOString().split('T')[0]
  });
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [basesData, assetTypesData, purchasesData] = await Promise.all([
          getBases(),
          getAssetTypes(),
          getPurchases()
        ]);
        
        setBases(basesData);
        setAssetTypes(assetTypesData);
        setPurchases(purchasesData);
      } catch (error) {
        console.error('Failed to load purchases data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  const handleFilterChange = async (e) => {
    const { name, value } = e.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);
    
    try {
      setLoading(true);
      const purchasesData = await getPurchases({
        startDate: updatedFilters.startDate || undefined,
        endDate: updatedFilters.endDate || undefined,
        baseId: updatedFilters.baseId ? parseInt(updatedFilters.baseId) : undefined,
        assetTypeId: updatedFilters.assetTypeId ? parseInt(updatedFilters.assetTypeId) : undefined
      });
      
      setPurchases(purchasesData);
    } catch (error) {
      console.error('Failed to filter purchases:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPurchase({ ...newPurchase, [name]: value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const purchaseData = {
        ...newPurchase,
        baseId: parseInt(newPurchase.baseId),
        assetTypeId: parseInt(newPurchase.assetTypeId),
        quantity: parseInt(newPurchase.quantity),
        cost: parseFloat(newPurchase.cost)
      };
      
      const createdPurchase = await createPurchase(purchaseData);
      setPurchases([createdPurchase, ...purchases]);
      
      setNewPurchase({
        baseId: '',
        assetTypeId: '',
        quantity: '',
        cost: '',
        date: new Date().toISOString().split('T')[0]
      });
      
      alert('Purchase recorded successfully!');
    } catch (error) {
      console.error('Failed to record purchase:', error);
      alert('Failed to record purchase. Please try again.');
    }
  };
  
  const getBaseName = (baseId) => {
    const base = bases.find(b => b.id === baseId);
    return base ? base.name : 'Unknown Base';
  };
  
  // Get asset type name by ID
  const getAssetTypeName = (assetTypeId) => {
    const assetType = assetTypes.find(t => t.id === assetTypeId);
    return assetType ? assetType.name : 'Unknown Asset Type';
  };
  
  return (
    <div>
      <h2 className="page-header">Purchases</h2>
      
      <div className="card form-card">
        <h3>Record New Purchase</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="baseId">Base:</label>
            <select 
              id="baseId"
              name="baseId" 
              value={newPurchase.baseId} 
              onChange={handleInputChange}
              required
            >
              <option value="">Select Base</option>
              {bases.map(base => (
                <option key={base.id} value={base.id}>{base.name}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="assetTypeId">Asset Type:</label>
            <select 
              id="assetTypeId"
              name="assetTypeId" 
              value={newPurchase.assetTypeId} 
              onChange={handleInputChange}
              required
            >
              <option value="">Select Asset Type</option>
              {assetTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="quantity">Quantity:</label>
            <input 
              type="number" 
              id="quantity"
              name="quantity" 
              value={newPurchase.quantity} 
              onChange={handleInputChange}
              min="1"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="cost">Cost ($):</label>
            <input 
              type="number" 
              id="cost"
              name="cost" 
              value={newPurchase.cost} 
              onChange={handleInputChange}
              min="0"
              step="0.01"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="date">Date:</label>
            <input 
              type="date" 
              id="date"
              name="date" 
              value={newPurchase.date} 
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Record Purchase</button>
          </div>
        </form>
      </div>
      
      <div className="card">
        <h3>Purchase History</h3>
        <div className="filters">
          <div className="filter-group">
            <label htmlFor="startDate">Start Date:</label>
            <input 
              type="date" 
              id="startDate"
              name="startDate" 
              value={filters.startDate} 
              onChange={handleFilterChange}
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="endDate">End Date:</label>
            <input 
              type="date" 
              id="endDate"
              name="endDate" 
              value={filters.endDate} 
              onChange={handleFilterChange}
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="filterBaseId">Base:</label>
            <select 
              id="filterBaseId"
              name="baseId" 
              value={filters.baseId} 
              onChange={handleFilterChange}
            >
              <option value="">All Bases</option>
              {bases.map(base => (
                <option key={base.id} value={base.id}>{base.name}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label htmlFor="filterAssetTypeId">Asset Type:</label>
            <select 
              id="filterAssetTypeId"
              name="assetTypeId" 
              value={filters.assetTypeId} 
              onChange={handleFilterChange}
            >
              <option value="">All Asset Types</option>
              {assetTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>
        </div>
        
        {loading ? (
          <div className="loading">Loading purchases...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Base</th>
                <th>Asset Type</th>
                <th>Quantity</th>
                <th>Cost ($)</th>
              </tr>
            </thead>
            <tbody>
              {purchases.length > 0 ? (
                purchases.map(purchase => (
                  <tr key={purchase.id}>
                    <td>{new Date(purchase.date).toLocaleDateString()}</td>
                    <td>{getBaseName(purchase.baseId)}</td>
                    <td>{getAssetTypeName(purchase.assetTypeId)}</td>
                    <td>{purchase.quantity.toLocaleString()}</td>
                    <td>{purchase.cost.toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data">No purchase records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Purchases;

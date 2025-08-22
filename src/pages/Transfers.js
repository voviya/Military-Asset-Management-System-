import React, { useState, useEffect } from 'react';
import { getAssetTypes, getBases, getTransfers, createTransfer, getInventory } from '../services/apiService';

const Transfers = () => {
  const [transfers, setTransfers] = useState([]);
  const [bases, setBases] = useState([]);
  const [assetTypes, setAssetTypes] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    fromBaseId: '',
    toBaseId: '',
    assetTypeId: ''
  });
  
  const [newTransfer, setNewTransfer] = useState({
    fromBaseId: '',
    toBaseId: '',
    assetTypeId: '',
    quantity: '',
    date: new Date().toISOString().split('T')[0]
  });
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [basesData, assetTypesData, transfersData, inventoryData] = await Promise.all([
          getBases(),
          getAssetTypes(),
          getTransfers(),
          getInventory()
        ]);
        
        setBases(basesData);
        setAssetTypes(assetTypesData);
        setTransfers(transfersData);
        setInventory(inventoryData);
      } catch (error) {
        console.error('Failed to load transfers data:', error);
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
      const transfersData = await getTransfers({
        startDate: updatedFilters.startDate || undefined,
        endDate: updatedFilters.endDate || undefined,
        fromBaseId: updatedFilters.fromBaseId ? parseInt(updatedFilters.fromBaseId) : undefined,
        toBaseId: updatedFilters.toBaseId ? parseInt(updatedFilters.toBaseId) : undefined,
        assetTypeId: updatedFilters.assetTypeId ? parseInt(updatedFilters.assetTypeId) : undefined
      });
      
      setTransfers(transfersData);
    } catch (error) {
      console.error('Failed to filter transfers:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleInputChange = async (e) => {
    const { name, value } = e.target;
    setNewTransfer({ ...newTransfer, [name]: value });
    
    // If fromBaseId or assetTypeId changed, update available quantity
    if (name === 'fromBaseId' || name === 'assetTypeId') {
      if (newTransfer.fromBaseId && newTransfer.assetTypeId) {
        try {
          const baseId = name === 'fromBaseId' ? parseInt(value) : parseInt(newTransfer.fromBaseId);
          const assetTypeId = name === 'assetTypeId' ? parseInt(value) : parseInt(newTransfer.assetTypeId);
          
          // Only fetch if both values are valid
          if (baseId && assetTypeId) {
            const inventoryData = await getInventory(baseId, assetTypeId);
            setInventory(inventoryData);
          }
        } catch (error) {
          console.error('Failed to load inventory data:', error);
        }
      }
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate transfer
    if (newTransfer.fromBaseId === newTransfer.toBaseId) {
      alert('Source and destination bases must be different.');
      return;
    }
    
    // Check available quantity
    const sourceInventoryItem = inventory.find(
      item => item.baseId === parseInt(newTransfer.fromBaseId) && 
              item.assetTypeId === parseInt(newTransfer.assetTypeId)
    );
    
    if (!sourceInventoryItem || sourceInventoryItem.quantity < parseInt(newTransfer.quantity)) {
      alert('Insufficient quantity available for transfer.');
      return;
    }
    
    try {
      const transferData = {
        ...newTransfer,
        fromBaseId: parseInt(newTransfer.fromBaseId),
        toBaseId: parseInt(newTransfer.toBaseId),
        assetTypeId: parseInt(newTransfer.assetTypeId),
        quantity: parseInt(newTransfer.quantity)
      };
      
      const createdTransfer = await createTransfer(transferData);
      setTransfers([createdTransfer, ...transfers]);
      
      // Update inventory data
      const updatedInventory = await getInventory();
      setInventory(updatedInventory);
      
      // Reset form
      setNewTransfer({
        fromBaseId: '',
        toBaseId: '',
        assetTypeId: '',
        quantity: '',
        date: new Date().toISOString().split('T')[0]
      });
      
      alert('Transfer recorded successfully!');
    } catch (error) {
      console.error('Failed to record transfer:', error);
      alert('Failed to record transfer. Please try again.');
    }
  };
  
  // Get base name by ID
  const getBaseName = (baseId) => {
    const base = bases.find(b => b.id === baseId);
    return base ? base.name : 'Unknown Base';
  };
  
  // Get asset type name by ID
  const getAssetTypeName = (assetTypeId) => {
    const assetType = assetTypes.find(t => t.id === assetTypeId);
    return assetType ? assetType.name : 'Unknown Asset Type';
  };
  
  // Get available quantity for selected base and asset type
  const getAvailableQuantity = () => {
    if (!newTransfer.fromBaseId || !newTransfer.assetTypeId) return 0;
    
    const inventoryItem = inventory.find(
      item => item.baseId === parseInt(newTransfer.fromBaseId) && 
              item.assetTypeId === parseInt(newTransfer.assetTypeId)
    );
    
    return inventoryItem ? inventoryItem.quantity : 0;
  };
  
  return (
    <div>
      <h2 className="page-header">Transfers</h2>
      
      <div className="card form-card">
        <h3>Initiate New Transfer</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fromBaseId">Source Base:</label>
            <select 
              id="fromBaseId"
              name="fromBaseId" 
              value={newTransfer.fromBaseId} 
              onChange={handleInputChange}
              required
            >
              <option value="">Select Source Base</option>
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
              value={newTransfer.assetTypeId} 
              onChange={handleInputChange}
              required
            >
              <option value="">Select Asset Type</option>
              {assetTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>
          
          {newTransfer.fromBaseId && newTransfer.assetTypeId && (
            <div className="form-info">
              <p>Available quantity: {getAvailableQuantity()}</p>
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="quantity">Quantity:</label>
            <input 
              type="number" 
              id="quantity"
              name="quantity" 
              value={newTransfer.quantity} 
              onChange={handleInputChange}
              min="1"
              max={getAvailableQuantity()}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="toBaseId">Destination Base:</label>
            <select 
              id="toBaseId"
              name="toBaseId" 
              value={newTransfer.toBaseId} 
              onChange={handleInputChange}
              required
            >
              <option value="">Select Destination Base</option>
              {bases.map(base => (
                <option 
                  key={base.id} 
                  value={base.id}
                  disabled={base.id.toString() === newTransfer.fromBaseId}
                >
                  {base.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="date">Date:</label>
            <input 
              type="date" 
              id="date"
              name="date" 
              value={newTransfer.date} 
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Initiate Transfer</button>
          </div>
        </form>
      </div>
      
      <div className="card">
        <h3>Transfer History</h3>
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
            <label htmlFor="fromBaseId">From Base:</label>
            <select 
              id="fromBaseId"
              name="fromBaseId" 
              value={filters.fromBaseId} 
              onChange={handleFilterChange}
            >
              <option value="">All Sources</option>
              {bases.map(base => (
                <option key={base.id} value={base.id}>{base.name}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label htmlFor="toBaseId">To Base:</label>
            <select 
              id="toBaseId"
              name="toBaseId" 
              value={filters.toBaseId} 
              onChange={handleFilterChange}
            >
              <option value="">All Destinations</option>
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
          <div className="loading">Loading transfers...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>From Base</th>
                <th>To Base</th>
                <th>Asset Type</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {transfers.length > 0 ? (
                transfers.map(transfer => (
                  <tr key={transfer.id}>
                    <td>{new Date(transfer.date).toLocaleDateString()}</td>
                    <td>{getBaseName(transfer.fromBaseId)}</td>
                    <td>{getBaseName(transfer.toBaseId)}</td>
                    <td>{getAssetTypeName(transfer.assetTypeId)}</td>
                    <td>{transfer.quantity.toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data">No transfer records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Transfers;

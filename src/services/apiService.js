import {
  assetTypes,
  bases,
  personnel,
  inventory,
  purchases as initialPurchases,
  transfers as initialTransfers,
  assignments as initialAssignments,
  expenditures as initialExpenditures
} from './mockData';

const getLocalData = (key, initialData) => {
  const storedData = localStorage.getItem(key);
  return storedData ? JSON.parse(storedData) : initialData;
};

const setLocalData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
  return data;
};

// Asset Types API
export const getAssetTypes = () => {
  return Promise.resolve(assetTypes);
};

// Bases API
export const getBases = () => {
  return Promise.resolve(bases);
};

// Personnel API
export const getPersonnel = () => {
  return Promise.resolve(personnel);
};

// Inventory API
export const getInventory = (baseId = null, assetTypeId = null) => {
  let data = getLocalData('inventory', inventory);
  
  if (baseId) {
    data = data.filter(item => item.baseId === baseId);
  }
  
  if (assetTypeId) {
    data = data.filter(item => item.assetTypeId === assetTypeId);
  }
  
  return Promise.resolve(data);
};

// Purchases API
export const getPurchases = (filters = {}) => {
  let data = getLocalData('purchases', initialPurchases);
  
  if (filters.baseId) {
    data = data.filter(item => item.baseId === filters.baseId);
  }
  
  if (filters.assetTypeId) {
    data = data.filter(item => item.assetTypeId === filters.assetTypeId);
  }
  
  if (filters.startDate && filters.endDate) {
    data = data.filter(item => {
      const date = new Date(item.date);
      return date >= new Date(filters.startDate) && date <= new Date(filters.endDate);
    });
  }
  
  return Promise.resolve(data);
};

export const createPurchase = (purchase) => {
  const purchases = getLocalData('purchases', initialPurchases);
  const newPurchase = {
    ...purchase,
    id: Math.max(...purchases.map(p => p.id), 0) + 1,
    date: purchase.date || new Date().toISOString().split('T')[0]
  };
  
  const updatedPurchases = [...purchases, newPurchase];
  setLocalData('purchases', updatedPurchases);
  
  // Update inventory
  updateInventory(purchase.baseId, purchase.assetTypeId, purchase.quantity);
  
  return Promise.resolve(newPurchase);
};

// Transfers API
export const getTransfers = (filters = {}) => {
  let data = getLocalData('transfers', initialTransfers);
  
  if (filters.fromBaseId) {
    data = data.filter(item => item.fromBaseId === filters.fromBaseId);
  }
  
  if (filters.toBaseId) {
    data = data.filter(item => item.toBaseId === filters.toBaseId);
  }
  
  if (filters.assetTypeId) {
    data = data.filter(item => item.assetTypeId === filters.assetTypeId);
  }
  
  if (filters.startDate && filters.endDate) {
    data = data.filter(item => {
      const date = new Date(item.date);
      return date >= new Date(filters.startDate) && date <= new Date(filters.endDate);
    });
  }
  
  return Promise.resolve(data);
};

export const createTransfer = (transfer) => {
  const transfers = getLocalData('transfers', initialTransfers);
  const newTransfer = {
    ...transfer,
    id: Math.max(...transfers.map(t => t.id), 0) + 1,
    date: transfer.date || new Date().toISOString().split('T')[0]
  };
  
  const updatedTransfers = [...transfers, newTransfer];
  setLocalData('transfers', updatedTransfers);
  
  // Update inventory (decrease from source base)
  updateInventory(transfer.fromBaseId, transfer.assetTypeId, -transfer.quantity);
  
  // Update inventory (increase at destination base)
  updateInventory(transfer.toBaseId, transfer.assetTypeId, transfer.quantity);
  
  return Promise.resolve(newTransfer);
};

// Assignments API
export const getAssignments = (filters = {}) => {
  let data = getLocalData('assignments', initialAssignments);
  
  if (filters.baseId) {
    data = data.filter(item => item.baseId === filters.baseId);
  }
  
  if (filters.assetTypeId) {
    data = data.filter(item => item.assetTypeId === filters.assetTypeId);
  }
  
  if (filters.personnelId) {
    data = data.filter(item => item.personnelId === filters.personnelId);
  }
  
  if (filters.startDate && filters.endDate) {
    data = data.filter(item => {
      const date = new Date(item.date);
      return date >= new Date(filters.startDate) && date <= new Date(filters.endDate);
    });
  }
  
  return Promise.resolve(data);
};

export const createAssignment = (assignment) => {
  const assignments = getLocalData('assignments', initialAssignments);
  const newAssignment = {
    ...assignment,
    id: Math.max(...assignments.map(a => a.id), 0) + 1,
    date: assignment.date || new Date().toISOString().split('T')[0]
  };
  
  const updatedAssignments = [...assignments, newAssignment];
  setLocalData('assignments', updatedAssignments);
  
  // Update inventory
  updateInventory(assignment.baseId, assignment.assetTypeId, -assignment.quantity);
  
  return Promise.resolve(newAssignment);
};

// Expenditures API
export const getExpenditures = (filters = {}) => {
  let data = getLocalData('expenditures', initialExpenditures);
  
  if (filters.baseId) {
    data = data.filter(item => item.baseId === filters.baseId);
  }
  
  if (filters.assetTypeId) {
    data = data.filter(item => item.assetTypeId === filters.assetTypeId);
  }
  
  if (filters.startDate && filters.endDate) {
    data = data.filter(item => {
      const date = new Date(item.date);
      return date >= new Date(filters.startDate) && date <= new Date(filters.endDate);
    });
  }
  
  return Promise.resolve(data);
};

export const createExpenditure = (expenditure) => {
  const expenditures = getLocalData('expenditures', initialExpenditures);
  const newExpenditure = {
    ...expenditure,
    id: Math.max(...expenditures.map(e => e.id), 0) + 1,
    date: expenditure.date || new Date().toISOString().split('T')[0]
  };
  
  const updatedExpenditures = [...expenditures, newExpenditure];
  setLocalData('expenditures', updatedExpenditures);
  
  // Update inventory
  updateInventory(expenditure.baseId, expenditure.assetTypeId, -expenditure.quantity);
  
  return Promise.resolve(newExpenditure);
};

// Helper function to update inventory
const updateInventory = (baseId, assetTypeId, quantityChange) => {
  const inventoryData = getLocalData('inventory', inventory);
  let inventoryItem = inventoryData.find(
    item => item.baseId === baseId && item.assetTypeId === assetTypeId
  );
  
  if (inventoryItem) {
    // Update existing inventory item
    inventoryItem.quantity += quantityChange;
  } else if (quantityChange > 0) {
    // Create new inventory item if it doesn't exist and quantity is positive
    inventoryItem = { baseId, assetTypeId, quantity: quantityChange };
    inventoryData.push(inventoryItem);
  }
  
  setLocalData('inventory', inventoryData);
};

// Dashboard data
export const getDashboardMetrics = async (filters = {}) => {
  const inventoryData = await getInventory(filters.baseId, filters.assetTypeId);
  const purchasesData = await getPurchases(filters);
  const transfersInData = await getTransfers({ toBaseId: filters.baseId, assetTypeId: filters.assetTypeId });
  const transfersOutData = await getTransfers({ fromBaseId: filters.baseId, assetTypeId: filters.assetTypeId });
  const assignmentsData = await getAssignments(filters);
  const expendituresData = await getExpenditures(filters);
  
  // Calculate total quantities
  const totalPurchases = purchasesData.reduce((sum, item) => sum + item.quantity, 0);
  const totalTransfersIn = transfersInData.reduce((sum, item) => sum + item.quantity, 0);
  const totalTransfersOut = transfersOutData.reduce((sum, item) => sum + item.quantity, 0);
  const totalAssigned = assignmentsData.reduce((sum, item) => sum + item.quantity, 0);
  const totalExpended = expendituresData.reduce((sum, item) => sum + item.quantity, 0);
  
  // Calculate opening and closing balances
  const netMovement = totalPurchases + totalTransfersIn - totalTransfersOut;
  const currentBalance = inventoryData.reduce((sum, item) => sum + item.quantity, 0);
  const openingBalance = currentBalance - netMovement;
  
  return {
    openingBalance,
    closingBalance: currentBalance,
    netMovement,
    assigned: totalAssigned,
    expended: totalExpended,
    purchases: totalPurchases,
    transfersIn: totalTransfersIn,
    transfersOut: totalTransfersOut
  };
};


export const assetTypes = [
  { id: 1, name: 'Vehicles', unit: 'units' },
  { id: 2, name: 'Weapons', unit: 'units' },
  { id: 3, name: 'Ammunition', unit: 'rounds' },
  { id: 4, name: 'Medical Supplies', unit: 'kits' },
  { id: 5, name: 'Communication Equipment', unit: 'units' }
];

export const bases = [
  { id: 1, name: 'Base Alpha', location: 'Northern Region' },
  { id: 2, name: 'Base Bravo', location: 'Southern Region' },
  { id: 3, name: 'Base Charlie', location: 'Eastern Region' },
  { id: 4, name: 'Base Delta', location: 'Western Region' }
];

export const personnel = [
  { id: 1, name: 'John Smith', rank: 'Captain', baseId: 1 },
  { id: 2, name: 'Emma Johnson', rank: 'Lieutenant', baseId: 1 },
  { id: 3, name: 'Michael Davis', rank: 'Sergeant', baseId: 2 },
  { id: 4, name: 'Sarah Wilson', rank: 'Captain', baseId: 2 },
  { id: 5, name: 'David Thompson', rank: 'Major', baseId: 3 },
  { id: 6, name: 'Jennifer Brown', rank: 'Lieutenant', baseId: 3 },
  { id: 7, name: 'Robert Miller', rank: 'Colonel', baseId: 4 },
  { id: 8, name: 'Patricia Garcia', rank: 'Captain', baseId: 4 }
];

export const inventory = [
  { baseId: 1, assetTypeId: 1, quantity: 50 },
  { baseId: 1, assetTypeId: 2, quantity: 200 },
  { baseId: 1, assetTypeId: 3, quantity: 10000 },
  { baseId: 2, assetTypeId: 1, quantity: 30 },
  { baseId: 2, assetTypeId: 2, quantity: 150 },
  { baseId: 2, assetTypeId: 3, quantity: 7500 },
  { baseId: 3, assetTypeId: 1, quantity: 40 },
  { baseId: 3, assetTypeId: 2, quantity: 180 },
  { baseId: 3, assetTypeId: 4, quantity: 300 },
  { baseId: 4, assetTypeId: 1, quantity: 25 },
  { baseId: 4, assetTypeId: 5, quantity: 100 }
];

export const purchases = [
  { id: 1, date: '2023-08-01', baseId: 1, assetTypeId: 1, quantity: 10, cost: 500000 },
  { id: 2, date: '2023-08-05', baseId: 1, assetTypeId: 2, quantity: 50, cost: 75000 },
  { id: 3, date: '2023-08-10', baseId: 2, assetTypeId: 3, quantity: 5000, cost: 25000 },
  { id: 4, date: '2023-08-15', baseId: 3, assetTypeId: 4, quantity: 100, cost: 50000 },
  { id: 5, date: '2023-08-20', baseId: 4, assetTypeId: 5, quantity: 20, cost: 100000 }
];

export const transfers = [
  { id: 1, date: '2023-08-03', fromBaseId: 1, toBaseId: 2, assetTypeId: 1, quantity: 5 },
  { id: 2, date: '2023-08-08', fromBaseId: 2, toBaseId: 3, assetTypeId: 2, quantity: 20 },
  { id: 3, date: '2023-08-12', fromBaseId: 3, toBaseId: 4, assetTypeId: 4, quantity: 30 },
  { id: 4, date: '2023-08-17', fromBaseId: 4, toBaseId: 1, assetTypeId: 5, quantity: 10 },
  { id: 5, date: '2023-08-22', fromBaseId: 1, toBaseId: 3, assetTypeId: 2, quantity: 15 }
];

export const assignments = [
  { id: 1, date: '2023-08-04', baseId: 1, assetTypeId: 1, quantity: 3, personnelId: 1 },
  { id: 2, date: '2023-08-09', baseId: 1, assetTypeId: 2, quantity: 10, personnelId: 2 },
  { id: 3, date: '2023-08-14', baseId: 2, assetTypeId: 1, quantity: 2, personnelId: 3 },
  { id: 4, date: '2023-08-19', baseId: 3, assetTypeId: 4, quantity: 20, personnelId: 5 },
  { id: 5, date: '2023-08-24', baseId: 4, assetTypeId: 5, quantity: 5, personnelId: 7 }
];

export const expenditures = [
  { id: 1, date: '2023-08-02', baseId: 1, assetTypeId: 3, quantity: 500, reason: 'Training Exercise' },
  { id: 2, date: '2023-08-07', baseId: 2, assetTypeId: 3, quantity: 300, reason: 'Field Operation' },
  { id: 3, date: '2023-08-11', baseId: 3, assetTypeId: 4, quantity: 15, reason: 'Medical Emergency' },
  { id: 4, date: '2023-08-16', baseId: 4, assetTypeId: 3, quantity: 200, reason: 'Training Exercise' },
  { id: 5, date: '2023-08-21', baseId: 1, assetTypeId: 3, quantity: 400, reason: 'Field Operation' }
];

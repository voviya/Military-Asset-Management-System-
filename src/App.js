import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Purchases from './pages/Purchases';
import Transfers from './pages/Transfers';
import Assignments from './pages/Assignments';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/purchases" element={
              <PrivateRoute roles={['Admin', 'Logistics Officer']}>
                <Purchases />
              </PrivateRoute>
            } />
            <Route path="/transfers" element={
              <PrivateRoute roles={['Admin', 'Logistics Officer', 'Base Commander']}>
                <Transfers />
              </PrivateRoute>
            } />
            <Route path="/assignments" element={
              <PrivateRoute roles={['Admin', 'Base Commander']}>
                <Assignments />
              </PrivateRoute>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;

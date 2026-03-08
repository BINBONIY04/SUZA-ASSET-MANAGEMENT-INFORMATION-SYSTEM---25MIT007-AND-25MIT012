
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Category from './Category';
import School from './School';
import './App.css';

function App() {
  return (
    <Router>
      <Sidebar />
      <div style={{ marginLeft: 220, padding: 20 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/category" replace />} />
          <Route path="/category" element={<Category />} />
          <Route path="/school" element={<School />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

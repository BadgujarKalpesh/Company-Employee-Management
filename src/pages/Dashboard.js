import React, { useState, useEffect } from 'react';
import { getCompanies } from '../services/companyService';
import { FaBuilding, FaUsers } from 'react-icons/fa';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({ companyCount: 0, employeeCount: 0 });

  useEffect(() => {
    const companies = getCompanies();
    const employeeCount = companies.reduce((sum, company) => sum + company.empInfo.length, 0);
    setStats({
      companyCount: companies.length,
      employeeCount: employeeCount,
    });
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="card-icon blue">
            <FaBuilding />
          </div>
          <div className="card-content">
            <h3>{stats.companyCount}</h3>
            <p>Total Companies</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon green">
            <FaUsers />
          </div>
          <div className="card-content">
            <h3>{stats.employeeCount}</h3>
            <p>Total Employees</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getCompanies, deleteCompany } from '../services/companyService';
import { toast } from 'react-toastify';
import { FaSearch } from 'react-icons/fa';
import './CompanyList.css';

function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setCompanies(getCompanies());
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      deleteCompany(id);
      setCompanies(getCompanies()); // Refresh list
      toast.success('Company deleted successfully!');
    }
  };

  const filteredCompanies = useMemo(() => {
    if (!searchTerm) {
      return companies;
    }
    return companies.filter(company =>
      company.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [companies, searchTerm]);

  return (
    <div className="list-container">
      <div className="list-header">
        <h1>Company List</h1>
        <div className="search-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by company name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredCompanies.length === 0 ? (
        <div className="no-data">No companies found.</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Created At</th>
              <th className="action-cell">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCompanies.map(company => (
              <tr key={company.id}>
                <td>{company.companyName}</td>
                <td>{company.email}</td>
                <td>{company.phoneNumber}</td>
                <td>{new Date(company.createdAt).toLocaleDateString()}</td>
                <td className="action-cell">
                  <Link to={`/company/edit/${company.id}`} className="action-btn edit-btn">Edit</Link>
                  <button onClick={() => handleDelete(company.id)} className="action-btn delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CompanyList;
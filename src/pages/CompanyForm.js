import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { addCompany, getCompanyById, updateCompany } from '../services/companyService';
import { toast } from 'react-toastify';
import { FaPlus, FaTrash } from 'react-icons/fa';
import './CompanyForm.css';

const initialCompanyState = {
  companyName: '', address: '', email: '', phoneNumber: '', empInfo: []
};

const initialEmployeeState = {
  empName: '', designation: '', joinDate: '', email: '', phoneNumber: '', skillInfo: [], educationInfo: []
};

const designationOptions = ['Developer', 'Manager', 'System Admin', 'Team Lead', 'PM'];
const skillOptions = ['Java', 'Angular', 'CSS', 'HTML', 'JavaScript', 'UI', 'SQL', 'React', 'PHP', 'GIT', 'AWS', 'Python', 'Django', 'C', 'C++', 'C#', 'Unity', 'R', 'AI', 'NLP', 'Photoshop', 'Node.js'];

function CompanyForm() {
  const [company, setCompany] = useState(initialCompanyState);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  useEffect(() => {
    if (isEditMode) {
      const existingCompany = getCompanyById(id);
      if (existingCompany) {
        setCompany(existingCompany);
      } else {
        toast.error("Company not found!");
        navigate('/companies');
      }
    }
  }, [id, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCompany(prev => ({ ...prev, [name]: value }));
  };

  const handleEmployeeChange = (empIndex, e) => {
    const { name, value } = e.target;
    const updatedEmployees = [...company.empInfo];
    updatedEmployees[empIndex] = { ...updatedEmployees[empIndex], [name]: value };
    setCompany(prev => ({ ...prev, empInfo: updatedEmployees }));
  };

  const handleNestedChange = (empIndex, key, nestedIndex, e) => {
    const { name, value } = e.target;
    const updatedEmployees = [...company.empInfo];
    const updatedNestedArray = [...updatedEmployees[empIndex][key]];
    updatedNestedArray[nestedIndex] = { ...updatedNestedArray[nestedIndex], [name]: value };
    updatedEmployees[empIndex][key] = updatedNestedArray;
    setCompany(prev => ({ ...prev, empInfo: updatedEmployees }));
  };

  const addEmployee = () => {
    setCompany(prev => ({ ...prev, empInfo: [...prev.empInfo, { ...initialEmployeeState }] }));
  };

  const removeEmployee = (empIndex) => {
    setCompany(prev => ({ ...prev, empInfo: prev.empInfo.filter((_, i) => i !== empIndex) }));
  };
  
  const addNested = (empIndex, key, initialState) => {
    const updatedEmployees = [...company.empInfo];
    if (!updatedEmployees[empIndex][key]) {
      updatedEmployees[empIndex][key] = [];
    }
    updatedEmployees[empIndex][key].push(initialState);
    setCompany(prev => ({ ...prev, empInfo: updatedEmployees }));
  };
  
  const removeNested = (empIndex, key, nestedIndex) => {
    const updatedEmployees = [...company.empInfo];
    updatedEmployees[empIndex][key] = updatedEmployees[empIndex][key].filter((_, i) => i !== nestedIndex);
    setCompany(prev => ({ ...prev, empInfo: updatedEmployees }));
  };

  const validate = () => {
    const newErrors = {};
    if (!company.companyName.trim()) newErrors.companyName = 'Company name is required.';
    if (!company.email) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(company.email)) {
      newErrors.email = 'Email is invalid.';
    }
    if (!company.phoneNumber) newErrors.phoneNumber = 'Phone number is required.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the errors before submitting.');
      return;
    }

    if (isEditMode) {
      updateCompany(company);
      toast.success('Company updated successfully!');
    } else {
      addCompany(company);
      toast.success('Company created successfully!');
    }
    navigate('/companies');
  };

  return (
    <div className="form-container">
      <h1>{isEditMode ? 'Edit' : 'New'} Company</h1>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Company Basic Info</legend>
          <div className="form-row">
            <div className="form-group">
              <label>Company Name <span className="required">*</span></label>
              <input name="companyName" value={company.companyName} onChange={handleChange} />
              {errors.companyName && <span className="error-msg">{errors.companyName}</span>}
            </div>
            <div className="form-group">
              <label>Company Address</label>
              <input name="address" value={company.address} onChange={handleChange} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email <span className="required">*</span></label>
              <input type="email" name="email" value={company.email} onChange={handleChange} />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label>Phone Number <span className="required">*</span></label>
              <input name="phoneNumber" value={company.phoneNumber} onChange={handleChange} />
              {errors.phoneNumber && <span className="error-msg">{errors.phoneNumber}</span>}
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Employee Info</legend>
          {company.empInfo.map((emp, i) => (
            <div key={i} className="employee-block">
              <h4>
                Employee {i + 1}
                <button type="button" className="btn-icon-remove" onClick={() => removeEmployee(i)}>
                  <FaTrash /> Remove
                </button>
              </h4>
              <div className="form-row">
                <div className="form-group"><label>Employee Name</label><input name="empName" value={emp.empName} onChange={(e) => handleEmployeeChange(i, e)} /></div>
                <div className="form-group"><label>Designation</label><select name="designation" value={emp.designation} onChange={(e) => handleEmployeeChange(i, e)}><option disabled value="">Select</option>{designationOptions.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
              </div>
               <div className="form-row">
                <div className="form-group"><label>Join Date</label><input type="date" name="joinDate" value={emp.joinDate} onChange={(e) => handleEmployeeChange(i, e)} /></div>
                <div className="form-group"><label>Email</label><input type="email" name="email" value={emp.email} onChange={(e) => handleEmployeeChange(i, e)} /></div>
                <div className="form-group"><label>Phone</label><input name="phoneNumber" value={emp.phoneNumber} onChange={(e) => handleEmployeeChange(i, e)} /></div>
              </div>

              <div className="nested-block">
                <h5>Skills <button type="button" className="btn-add-small" onClick={() => addNested(i, 'skillInfo', { skillName: '', skillRating: '' })}><FaPlus /> Add Skill</button></h5>
                {emp.skillInfo && emp.skillInfo.map((skill, j) => (
                  <div key={j} className="nested-row">
                    <select name="skillName" value={skill.skillName} onChange={(e) => handleNestedChange(i, 'skillInfo', j, e)}><option disabled value="">Select Skill</option>{skillOptions.map(s => <option key={s} value={s}>{s}</option>)}</select>
                    <input type="number" name="skillRating" value={skill.skillRating} onChange={(e) => handleNestedChange(i, 'skillInfo', j, e)} placeholder="Rating (1-5)" />
                    <button type="button" className="btn-remove-small" onClick={() => removeNested(i, 'skillInfo', j)}><FaTrash /></button>
                  </div>
                ))}
              </div>

              <div className="nested-block">
                <h5>Education <button type="button" className="btn-add-small" onClick={() => addNested(i, 'educationInfo', { instituteName: '', courseName: '', completedYear: '' })}><FaPlus /> Add Education</button></h5>
                {emp.educationInfo && emp.educationInfo.map((edu, k) => (
                  <div key={k} className="nested-row education-row">
                    <input name="instituteName" value={edu.instituteName} onChange={(e) => handleNestedChange(i, 'educationInfo', k, e)} placeholder="School/College Name" />
                    <input name="courseName" value={edu.courseName} onChange={(e) => handleNestedChange(i, 'educationInfo', k, e)} placeholder="Course Name" />
                    <input name="completedYear" value={edu.completedYear} onChange={(e) => handleNestedChange(i, 'educationInfo', k, e)} placeholder="e.g., Mar 2021" />
                    <button type="button" className="btn-remove-small" onClick={() => removeNested(i, 'educationInfo', k)}><FaTrash /></button>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button type="button" className="btn btn-add" onClick={addEmployee}>
            <FaPlus /> Add Employee
          </button>
        </fieldset>
        
        <div className="form-actions">
          <button type="submit" className="btn-submit">{isEditMode ? 'Update' : 'Save'} Company</button>
        </div>
      </form>
    </div>
  );
}

export default CompanyForm;
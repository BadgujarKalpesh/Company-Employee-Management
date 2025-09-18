const STORAGE_KEY = 'companies';

const getCompanies = () => {
  const companiesJson = localStorage.getItem(STORAGE_KEY);
  return companiesJson ? JSON.parse(companiesJson) : [];
};

const saveCompanies = (companies) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(companies));
};

export const getCompanyById = (id) => {
  return getCompanies().find(c => c.id === id);
};

export const addCompany = (company) => {
  const companies = getCompanies();
  const newCompany = {
    ...company,
    id: new Date().getTime().toString(), // Simple unique ID
    createdAt: new Date().toISOString()
  };
  companies.push(newCompany);
  saveCompanies(companies);
};

export const updateCompany = (updatedCompany) => {
  let companies = getCompanies();
  companies = companies.map(c => c.id === updatedCompany.id ? updatedCompany : c);
  saveCompanies(companies);
};

export const deleteCompany = (id) => {
  let companies = getCompanies();
  companies = companies.filter(c => c.id !== id);
  saveCompanies(companies);
};

// Export getCompanies directly
export { getCompanies };
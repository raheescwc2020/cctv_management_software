import React, { useState, useMemo } from 'react';

// --- Dummy Data ---
const WAREHOUSE_DATA = [
  { id: 1, name: 'Trivandrum', email: 'tvm.warehouse@logistics.com', mobile: '9876543210', manager: 'Anu Varghese', active: true },
  { id: 2, name: 'Kochi', email: 'koc.warehouse@logistics.com', mobile: '9876543211', manager: 'Babu Nambiar', active: true },
  { id: 3, name: 'Eranakulam', email: 'ern.warehouse@logistics.com', mobile: '9876543212', manager: 'Chithra Menon', active: false },
  { id: 4, name: 'Edathala', email: 'eda.warehouse@logistics.com', mobile: '9876543213', manager: 'Devan Nair', active: true },
  { id: 5, name: 'Trivandrum', email: 'tvm2.warehouse@logistics.com', mobile: '9876543214', manager: 'Esha Khan', active: true },
  { id: 6, name: 'Kochi', email: 'koc2.warehouse@logistics.com', mobile: '9876543215', manager: 'Firoz Ali', active: false },
  { id: 7, name: 'Eranakulam', email: 'ern2.warehouse@logistics.com', mobile: '9876543216', manager: 'Gayathri S.', active: true },
  { id: 8, name: 'Edathala', email: 'eda2.warehouse@logistics.com', mobile: '9876543217', manager: 'Hari Krishnan', active: true },
  { id: 9, name: 'Trivandrum', email: 'tvm3.warehouse@logistics.com', mobile: '9876543218', manager: 'Indu Nair', active: true },
];

const WAREHOUSE_OPTIONS = ['All', 'Trivandrum', 'Kochi', 'Eranakulam', 'Edathala'];
const ITEMS_PER_PAGE = 5;

const WarehouseTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWarehouse, setSelectedWarehouse] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Filtering & Searching Logic (Memoized for performance)
  const filteredData = useMemo(() => {
    let searchableData = WAREHOUSE_DATA;

    // Filter by Warehouse Name Dropdown
    if (selectedWarehouse !== 'All') {
      searchableData = searchableData.filter(item => item.name === selectedWarehouse);
    }

    // Search Box Filter
    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      searchableData = searchableData.filter(item => 
        item.name.toLowerCase().includes(lowerCaseSearchTerm) ||
        item.email.toLowerCase().includes(lowerCaseSearchTerm) ||
        item.mobile.includes(lowerCaseSearchTerm) ||
        item.manager.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }

    // Reset to page 1 whenever filters change
    setCurrentPage(1); 
    return searchableData;
  }, [searchTerm, selectedWarehouse]);

  // 2. Pagination Logic
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Warehouse Master List</h1>

      {/* --- Filter & Search Controls --- */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        
        {/* Search Box (Searches All Details) */}
        <input
          type="text"
          placeholder="Search by Name, Email, Mobile, or Manager..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 flex-grow sm:w-1/2"
        />

        {/* Warehouse Dropdown Filter */}
        <select
          value={selectedWarehouse}
          onChange={(e) => setSelectedWarehouse(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white sm:w-1/4"
        >
          {WAREHOUSE_OPTIONS.map(option => (
            <option key={option} value={option}>{option === 'All' ? 'All Warehouses' : option}</option>
          ))}
        </select>
      </div>

      {/* --- Table --- */}
      <div className="overflow-x-auto shadow-xl rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Warehouse Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Warehouse Manager</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Active Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.mobile}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.manager}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {item.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">No results found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* --- Pagination Controls --- */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4 p-4 border-t border-gray-200 bg-white rounded-b-lg">
          <div className="text-sm text-gray-700">
            Showing **{((currentPage - 1) * ITEMS_PER_PAGE) + 1}** to **{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)}** of **{filteredData.length}** results
          </div>
          <div className="flex space-x-1">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm font-medium border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {/* Page Number Buttons */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`px-3 py-1 text-sm font-medium border rounded-lg ${
                  currentPage === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm font-medium border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WarehouseTable;
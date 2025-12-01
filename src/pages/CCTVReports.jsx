import React, { useState, useMemo, useEffect } from 'react';

// --- Placeholder/Mock Imports (You will replace these in a real project) ---
// const Box = ({ children, className }) => <div className={className}>{children}</div>;
// const Chip = ({ label, onDelete }) => <button onClick={onDelete} className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full flex items-center">{label} <span className="ml-1 font-bold">x</span></button>;
// const Header = ({ title }) => <h1 className="text-3xl font-bold text-gray-800 mb-6">{title}</h1>;
// const cameraData = [ /* Your actual data array */ ];
// NOTE: I'm keeping the core structure simple as your original used basic HTML elements for the table.
// I will use Tailwind to style those basic elements.

// --- Helper Functions and Constants (Unchanged) ---
const toTitleCase = (str) => {
  const s = str.replace(/_/g, ' ');
  return s.toLowerCase().split(' ').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

const ALL_COLUMNS = [
  { key: 'record_id', label: 'ID', defaultVisible: true },
  { key: 'region', label: 'Region', defaultVisible: true },
  { key: 'warehouse', label: 'Warehouse', defaultVisible: true },
  { key: 'installation_month_year', label: 'Install Date', defaultVisible: false },
  { key: 'technology_based', label: 'Tech', defaultVisible: true },
  { key: 'total_analog_cameras_installed', label: 'Total Analog', defaultVisible: false },
  { key: 'total_ip_cameras_installed', label: 'Total IP', defaultVisible: false },
  { key: 'working_analog_cameras', label: 'Working Analog', defaultVisible: true },
  { key: 'working_ip_cameras', label: 'Working IP', defaultVisible: true },
  { key: 'static_public_ip', label: 'Static IP', defaultVisible: true },
  { key: 'vendor_name', label: 'Vendor', defaultVisible: false },
  { key: 'comments', label: 'Comments', defaultVisible: false },
];

const ITEMS_PER_PAGE = 10; // Increased for better table view

// --- Mock Data --- (Since cameraData wasn't provided, I'll use a small mock)
const mockCameraData = [
    { record_id: 1, region: 'North', warehouse: 'W-A', installation_month_year: '2023-01', technology_based: 'IP', total_analog_cameras_installed: 5, total_ip_cameras_installed: 10, working_analog_cameras: 5, working_ip_cameras: 10, static_public_ip: true, vendor_name: 'Vendor X', comments: 'None' },
    { record_id: 2, region: 'South', warehouse: 'W-B', installation_month_year: '2023-05', technology_based: 'Analog', total_analog_cameras_installed: 15, total_ip_cameras_installed: 2, working_analog_cameras: 10, working_ip_cameras: 2, static_public_ip: false, vendor_name: 'Vendor Y', comments: 'Upgrade pending' },
    { record_id: 3, region: 'North', warehouse: 'W-C', installation_month_year: '2024-03', technology_based: 'Hybrid', total_analog_cameras_installed: 3, total_ip_cameras_installed: 7, working_analog_cameras: 3, working_ip_cameras: 7, static_public_ip: true, vendor_name: 'Vendor Z', comments: 'OK' },
    { record_id: 4, region: 'East', warehouse: 'W-D', installation_month_year: '2023-11', technology_based: 'IP', total_analog_cameras_installed: 0, total_ip_cameras_installed: 20, working_analog_cameras: 0, working_ip_cameras: 18, static_public_ip: true, vendor_name: 'Vendor X', comments: 'Two IP failed' },
    { record_id: 5, region: 'South', warehouse: 'W-E', installation_month_year: '2024-01', technology_based: 'Analog', total_analog_cameras_installed: 10, total_ip_cameras_installed: 0, working_analog_cameras: 10, working_ip_cameras: 0, static_public_ip: false, vendor_name: 'Vendor Z', comments: 'Needs IP assessment' },
];

const CameraDetailsTable = ({ cameraData = mockCameraData }) => {
  const [data] = useState(cameraData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRegion, setFilterRegion] = useState('');
  const [filterWarehouse, setFilterWarehouse] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [columnVisibility, setColumnVisibility] = useState(
    ALL_COLUMNS.reduce((acc, col) => {
      acc[col.key] = col.defaultVisible;
      return acc;
    }, {})
  );

  const [columnSearchTerm, setColumnSearchTerm] = useState('');
  const [isColumnDropdownOpen, setIsColumnDropdownOpen] = useState(false);

  // Extract unique filter options
  const regions = useMemo(() => [...new Set(data.map(item => item.region))], [data]);
  const warehouses = useMemo(() => [...new Set(data.map(item => item.warehouse))], [data]);

  // --- Filtering, Searching, and Pagination Logic (Unchanged) ---
  const filteredData = useMemo(() => {
    let result = data;
    if (filterRegion) {
      result = result.filter(item => item.region === filterRegion);
    }
    if (filterWarehouse) {
      result = result.filter(item => item.warehouse === filterWarehouse);
    }
    if (searchTerm) {
      const lowerCaseSearch = searchTerm.toLowerCase();
      result = result.filter(item => 
        Object.values(item).some(value => 
          String(value).toLowerCase().includes(lowerCaseSearch)
        )
      );
    }
    return result;
  }, [data, filterRegion, filterWarehouse, searchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredData.length]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredData.slice(start, end);
  }, [filteredData, currentPage]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };


  // --- Column Visibility Logic (Updated) ---
  const toggleColumnVisibility = (key) => {
    setColumnVisibility(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const visibleColumns = ALL_COLUMNS.filter(col => columnVisibility[col.key]);

  const searchableColumns = ALL_COLUMNS.filter(col => 
    col.label.toLowerCase().includes(columnSearchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📷 Warehouse Camera Details</h1>

      {/* 1. Filter and Search Bar Container */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-white shadow-lg rounded-lg mb-6">
        
        {/* Global Search Box */}
        <div className="flex-grow min-w-[200px]">
          <label htmlFor="globalSearch" className="block text-xs font-medium text-gray-500 mb-1">
            Global Search (All Fields)
          </label>
          <input
            type="text"
            id="globalSearch"
            placeholder="Search all records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Region Filter */}
        <div className="min-w-[150px]">
          <label htmlFor="filterRegion" className="block text-xs font-medium text-gray-500 mb-1">
            Region
          </label>
          <select 
            id="filterRegion"
            value={filterRegion} 
            onChange={(e) => setFilterRegion(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Regions</option>
            {regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Warehouse Filter */}
        <div className="min-w-[150px]">
          <label htmlFor="filterWarehouse" className="block text-xs font-medium text-gray-500 mb-1">
            Warehouse
          </label>
          <select 
            id="filterWarehouse"
            value={filterWarehouse} 
            onChange={(e) => setFilterWarehouse(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Warehouses</option>
            {warehouses.map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>

        {/* Column Selector Dropdown */}
        <div className="relative min-w-[200px]">
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Visible Columns
          </label>
          <button
            type="button"
            onClick={() => setIsColumnDropdownOpen(!isColumnDropdownOpen)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white text-left focus:ring-blue-500 focus:border-blue-500"
          >
            {visibleColumns.length} Columns Active <span className="float-right">&#9662;</span>
          </button>
          
          {isColumnDropdownOpen && (
            <div className="absolute z-10 mt-1 w-64 bg-white border border-gray-300 rounded-lg shadow-xl max-h-60 overflow-y-auto">
              {/* Search input for columns */}
              <input
                type="text"
                placeholder="Search columns..."
                value={columnSearchTerm}
                onChange={(e) => setColumnSearchTerm(e.target.value)}
                className="w-full p-2 border-b border-gray-200 sticky top-0"
              />
              
              {/* Checkbox list */}
              <div className="p-2">
                {searchableColumns.map(col => (
                  <div key={col.key} className="flex items-center py-1">
                    <input
                      type="checkbox"
                      id={col.key}
                      checked={columnVisibility[col.key]}
                      onChange={() => toggleColumnVisibility(col.key)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor={col.key} className="ml-2 text-sm text-gray-700">
                      {col.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* 2. Data Table */}
      <div className="overflow-x-auto shadow-xl rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {visibleColumns.map(col => (
                <th 
                  key={col.key} 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.length > 0 ? (
              paginatedData.map(item => (
                <tr key={item.record_id} className="hover:bg-gray-50">
                  {visibleColumns.map(col => (
                    <td 
                      key={col.key} 
                      className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                    >
                      {/* Render logic */}
                      {typeof item[col.key] === 'boolean' ? (
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item[col.key] ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {item[col.key] ? 'Yes' : 'No'}
                          </span>
                      ) : item[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={visibleColumns.length} className="px-6 py-4 text-center text-sm text-gray-500">
                  No records found matching the criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* 3. Pagination Controls */}
      <div className="flex justify-between items-center mt-4 p-4 border-t border-gray-200 bg-white rounded-b-lg">
        <div className="text-sm text-gray-700">
          Showing **{((currentPage - 1) * ITEMS_PER_PAGE) + 1}** to **{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)}** of **{filteredData.length}** records
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => goToPage(currentPage - 1)} 
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="self-center text-sm">Page **{currentPage}** of **{totalPages}**</span>
          <button 
            onClick={() => goToPage(currentPage + 1)} 
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraDetailsTable;
import React, { useState, useMemo, useEffect } from 'react';
import { Box, Chip } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import Header from '@/components/Header';
import cameraData from '@/Data/warehouse_camera_data';
// --- Sample Data (Derived from the video content) ---

 // Assuming you save the JSON above to data.js

// Helper to convert snake_case to Title Case for headers
const toTitleCase = (str) => {
  const s = str.replace(/_/g, ' ');
  return s.toLowerCase().split(' ').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

// Define all possible columns and their initial visibility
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
  // Add all other keys here as needed
];

const ITEMS_PER_PAGE = 5;

const CameraDetailsTable = () => {
  const [data, setData] = useState(cameraData);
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

  // Extract unique filter options
  const regions = useMemo(() => [...new Set(data.map(item => item.region))], [data]);
  const warehouses = useMemo(() => [...new Set(data.map(item => item.warehouse))], [data]);

  // --- Filtering, Searching, and Pagination Logic ---

  const filteredData = useMemo(() => {
    let result = data;

    // 1. Region Filter
    if (filterRegion) {
      result = result.filter(item => item.region === filterRegion);
    }

    // 2. Warehouse Filter
    if (filterWarehouse) {
      result = result.filter(item => item.warehouse === filterWarehouse);
    }
    
    // 3. Global Search Filter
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

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredData.length]);

  // Pagination slice
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredData.slice(start, end);
  }, [filteredData, currentPage]);


  // --- Column Visibility Toggle ---

  const toggleColumnVisibility = (key) => {
    setColumnVisibility(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Get currently visible columns
  const visibleColumns = ALL_COLUMNS.filter(col => columnVisibility[col.key]);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Warehouse Camera Details</h1>
      
      {/* 1. Global Search Box */}
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Global Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', width: '300px', marginRight: '20px', border: '1px solid #ccc' }}
        />
      </div>

      {/* 2. Filters and Column Selector */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'flex-start' }}>
        {/* Region Filter */}
        <div>
          <label>Region: </label>
          <select 
            value={filterRegion} 
            onChange={(e) => setFilterRegion(e.target.value)}
            style={{ padding: '8px', border: '1px solid #ccc' }}
          >
            <option value="">All Regions</option>
            {regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Warehouse Filter */}
        <div>
          <label>Warehouse: </label>
          <select 
            value={filterWarehouse} 
            onChange={(e) => setFilterWarehouse(e.target.value)}
            style={{ padding: '8px', border: '1px solid #ccc' }}
          >
            <option value="">All Warehouses</option>
            {warehouses.map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>

        {/* Column Selector Dropdown (Simple checkbox list for demo) */}
        <div style={{ border: '1px solid #ccc', padding: '10px', maxHeight: '200px', overflowY: 'auto' }}>
          <strong>Visible Columns:</strong>
          {ALL_COLUMNS.map(col => (
            <div key={col.key}>
              <input
                type="checkbox"
                id={col.key}
                checked={columnVisibility[col.key]}
                onChange={() => toggleColumnVisibility(col.key)}
              />
              <label htmlFor={col.key} style={{ marginLeft: '5px' }}>{col.label}</label>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Data Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: '800px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              {visibleColumns.map(col => (
                <th 
                  key={col.key} 
                  style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map(item => (
                <tr key={item.record_id}>
                  {visibleColumns.map(col => (
                    <td 
                      key={col.key} 
                      style={{ border: '1px solid #ddd', padding: '10px' }}
                    >
                      {/* Simple rendering logic for boolean/string/number */}
                      {typeof item[col.key] === 'boolean' ? (item[col.key] ? 'Yes' : 'No') : item[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={visibleColumns.length} style={{ textAlign: 'center', padding: '15px' }}>
                  No records found matching the criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* 4. Pagination Controls */}
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>
          Showing {paginatedData.length} of {filteredData.length} records
        </span>
        <div>
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
            disabled={currentPage === 1}
            style={{ padding: '8px 15px', marginRight: '10px', cursor: 'pointer' }}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
            disabled={currentPage === totalPages}
            style={{ padding: '8px 15px', marginLeft: '10px', cursor: 'pointer' }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraDetailsTable;
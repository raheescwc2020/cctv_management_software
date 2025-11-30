import React from 'react';
import { Box, Chip } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import Header from '@/components/Header';
// --- Sample Data (Derived from the video content) ---
const initialRows = [
  { 
    id: 1, 
    updated: '10/18/2024 10:33 AM', region: 'Kochi', warehouse: 'Edathala', 
    statusLiveConfig: 'Yes', statusLiveFeed: 'Yes', currentTotalFeed: 15, 
    totalCameras: 13, nonWorkingCameras: 2, installMonth: 'October', 
    installYear: 2019, makeModel: 'CP PLUS - DOME:x, BULLET:y' 
  },
  { 
    id: 2, 
    updated: '10/18/2024 12:07 PM', region: 'Kochi', warehouse: 'Ernakulam', 
    statusLiveConfig: 'Yes', statusLiveFeed: 'Yes', currentTotalFeed: 16, 
    totalCameras: 16, nonWorkingCameras: 0, installMonth: 'March', 
    installYear: 2019, makeModel: 'CP PLUS - DOME:x, BULLET:y' 
  },
  { 
    id: 3, 
    updated: '10/18/2024 11:51 AM', region: 'Kochi', warehouse: 'Kakkanad', 
    statusLiveConfig: 'Yes', statusLiveFeed: 'Yes', currentTotalFeed: 16, 
    totalCameras: 16, nonWorkingCameras: 0, installMonth: 'March', 
    installYear: 2019, makeModel: 'CP PLUS - DOME:x, BULLET:y' 
  },
  { 
    id: 4, 
    updated: '1/24/2025 5:29 PM', region: 'Kochi', warehouse: 'Kakkanchery', 
    statusLiveConfig: 'Yes', statusLiveFeed: 'Yes', currentTotalFeed: 15, 
    totalCameras: 12, nonWorkingCameras: 3, installMonth: 'September', 
    installYear: 2019, makeModel: 'CP PLUS - DOME:x, BULLET:y' 
  },
  { 
    id: 5, 
    updated: '1/24/2025 5:30 PM', region: 'Kochi', warehouse: 'Kanjikode', 
    statusLiveConfig: 'Yes', statusLiveFeed: 'No', currentTotalFeed: 15, 
    totalCameras: 15, nonWorkingCameras: 0, installMonth: 'May', 
    installYear: 2019, makeModel: 'CP PLUS - DOME:x, BULLET:y' 
  },
  { 
    id: 6, 
    updated: '12/19/2024 1:06 PM', region: 'Kochi', warehouse: 'Kannur', 
    statusLiveConfig: 'Yes', statusLiveFeed: 'Yes', currentTotalFeed: 16, 
    totalCameras: 14, nonWorkingCameras: 2, installMonth: 'March', 
    installYear: 2022, makeModel: 'CP PLUS - DOME:x, BULLET:y' 
  },
  // ... more data can be added here
];

const CCTVListTable = () => {
  // --- Column Definitions ---
  const columns = [
    { field: 'id', headerName: 'Sr.No', width: 70 },
    { field: 'updated', headerName: 'Updated Date', width: 150 },
    { field: 'region', headerName: 'Region', width: 100 },
    { field: 'warehouse', headerName: 'Warehouse', width: 150 },
    { 
      field: 'statusLiveConfig', 
      headerName: 'Status of Live Web Config', 
      width: 150,
      // Custom rendering for a better color theme and readability
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          color={params.value === 'Yes' ? 'success' : 'error'}
          size="small"
          variant="filled"
        />
      ),
    },
    { 
      field: 'statusLiveFeed', 
      headerName: 'Status of Live Web Feed', 
      width: 150,
      // Custom rendering for a better color theme and readability
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          color={params.value === 'Yes' ? 'success' : 'error'}
          size="small"
          variant="filled"
        />
      ),
    },
    { field: 'currentTotalFeed', headerName: 'Current Total No. of Web Feed', type: 'number', width: 130 },
    { field: 'totalCameras', headerName: 'Total No. of Cameras', type: 'number', width: 110 },
    { 
      field: 'nonWorkingCameras', 
      headerName: 'Total No. of Non-Working Cameras', 
      type: 'number', 
      width: 150,
      // Highlight non-zero non-working cameras
      cellClassName: (params) => (
        params.value > 0 ? 'MuiDataGrid-cell--nonWorking' : ''
      ),
    },
    { 
      field: 'installYear', 
      headerName: 'Year of Installation', 
      type: 'number', 
      width: 100 
    },
    { field: 'makeModel', headerName: 'Make & Model', width: 300, sortable: false },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
     <Header/>

    <Box sx={{ height: 600, width: '100%' }}>
      <h2>CCTV List Portal 🎥</h2> <a href="/add">Add Details</a>
      <DataGrid
        rows={initialRows}
        columns={columns}
        // --- Better Filtering, Sorting, and Pagination ---
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10, page: 0 },
          },
          // Enable sorting by default for the 'updated' column
          sorting: {
            sortModel: [{ field: 'updated', sort: 'desc' }],
          },
        }}
        pageSizeOptions={[5, 10, 25]}
        // Enables filtering on all columns by default
        disableDensitySelector 
        disableColumnMenu
        
        // --- Custom Color Theme and Styling ---
        sx={{
          // Header background and text color
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#1976D2', // Primary Blue
            color: '#FFFFFF',
            fontSize: '1rem',
          },
          // Row hover effect
          '& .MuiDataGrid-row:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)', // Light blue hover
          },
          // Cell styling for non-working cameras
          '& .MuiDataGrid-cell--nonWorking': {
            backgroundColor: 'rgba(255, 0, 0, 0.1)', // Light Red background
            fontWeight: 'bold',
            color: '#D32F2F', // Red text
          },
          // Alternating row color (light grey for odd rows)
          '& .MuiDataGrid-row:nth-of-type(odd)': {
            backgroundColor: '#F5F5F5', 
          },
          border: '1px solid #E0E0E0',
        }}
      />
    </Box>
    </div>
  );
};

export default CCTVListTable;
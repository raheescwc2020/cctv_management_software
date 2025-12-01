import { useState } from 'react'
import DashboardMain from '@/pages/Home'
import CameraDetailsTable from '@/pages/CCTVReports'
import CCTVFORM from '@/pages/AddDetails'
import Header from '@/components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sidebar from '@/components/SideBar'
import WarehouseMasterForm from '@/pages/WarehouseCreate'
import WarehouseTable from '@/pages/WarehouseList'

function App() {
  const [count, setCount] = useState(0)

  return (
    // <BrowserRouter> must be the outer wrapper for all router-dependent components
    <BrowserRouter> 
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Header is outside the Routes */}
        <Header /> 
        
        <div style={{ display: 'flex', flexGrow: 1 }}>
          {/* Sidebar is outside the Routes but inside BrowserRouter */}
          <Sidebar /> 
          
          {/* Main Content Area where routes are rendered */}
          <main style={{ flexGrow: 1, padding: '20px' }}>
            <Routes>
              {/* CCTV Installation Details Routes */}
              <Route path="/" element={<DashboardMain />} />
              <Route path="/reports" element={<CameraDetailsTable />} />
              <Route path="/add" element={<CCTVFORM />} />

              {/* Warehouse Master Routes (as defined in your Sidebar) */}
              <Route path="/add_warehouse" element={<WarehouseMasterForm/>}/>
              <Route path="/list_warehouse" element={<WarehouseTable/>}/>
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
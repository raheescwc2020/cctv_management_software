import { useState } from 'react'
import DashboardMain from '@/pages/Home'
import CCTVListTable from '@/pages/CCTVReports'
import CCTVFORM from '@/pages/AddDetails'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
<Routes>

      <Route
          path="/"
          element={<DashboardMain/>
          
          }
        />

         <Route
          path="/reports"
          element={<CCTVListTable/>
          
          }
        />

          <Route
          path="/add"
          element={<CCTVFORM/>
          
          }
        />
</Routes>
      
    </BrowserRouter>
    
    </>
  )
}

export default App

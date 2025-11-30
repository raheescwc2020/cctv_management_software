import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
// Assuming you are using react-router-dom for navigation

// Component for the collapsible menu item
const CollapsibleMenuItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Major Menu Header */}
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-700 transition-colors duration-150"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-white font-semibold">{title}</span>
        <svg
          className={`w-4 h-4 text-white transform transition-transform duration-300 ${isOpen ? 'rotate-90' : 'rotate-0'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </div>

      {/* Submenu Items */}
      <div 
        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        {children}
      </div>
    </div>
  );
};

// Component for the individual submenu link
const SubMenuLink = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => 
      `block py-2 pl-8 text-sm transition-colors duration-150 ${
        isActive 
          ? 'bg-gray-600 text-yellow-300 font-medium border-l-4 border-yellow-500' 
          : 'text-gray-300 hover:bg-gray-800'
      }`
    }
  >
    {label}
  </NavLink>
);

const Sidebar = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar Container: Black background, fixed width */}
      <aside className="w-64 bg-gray-900 flex flex-col shadow-2xl">
        <div className="p-4 text-white text-xl font-bold border-b border-gray-700">
          Camera Dashboard
        </div>

        {/* Navigation Links Container */}
        <nav className="flex-1 overflow-y-auto">
          {/* 1. Dashboard Menu */}
          <NavLink
            to="/"
            className={({ isActive }) => 
              `flex items-center p-4 hover:bg-gray-700 transition-colors duration-150 ${
                isActive ? 'bg-gray-700 text-yellow-300' : 'text-white'
              }`
            }
          >
            <span className="font-semibold">🏠 Dashboard</span>
          </NavLink>

          {/* 2. CCTV Installation Details Menu */}
          <CollapsibleMenuItem title="📹 CCTV Installation Details">
            <SubMenuLink to="/reports" label="Installation Records" />
            <SubMenuLink to="/add" label="Add New Records" />
          </CollapsibleMenuItem>

          {/* 3. Warehouse Master Menu */}
          <CollapsibleMenuItem title="🏭 Warehouse Master">
            <SubMenuLink to="/add_warehouse" label="Create New" />
            <SubMenuLink to="/list_warehouse" label="List Warehouse" />
          </CollapsibleMenuItem>
        </nav>
      </aside>

      {/* Main Content Area (for demonstration, you'd place your router content here) */}
      {/* <main className="flex-1 p-6">
        <Outlet /> 
      </main> */}
    </div>
  );
};

export default Sidebar;
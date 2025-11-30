import React, { useState } from 'react';
import { 
  Camera, 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  MapPin, 
  DollarSign, 
  Server,
  Video,
  FileText
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';

import Header from '@/Components/Header';

// --- Mock Data ---

const regionalData = [
  { name: 'North', uptime: 92, complaints: 45 },
  { name: 'South', uptime: 98, complaints: 12 },
  { name: 'East', uptime: 88, complaints: 56 },
  { name: 'West', uptime: 95, complaints: 20 },
  { name: 'Central', uptime: 99, complaints: 5 },
];

const ticketTrend = [
  { day: 'Mon', new: 12, resolved: 10 },
  { day: 'Tue', new: 18, resolved: 15 },
  { day: 'Wed', new: 8, resolved: 12 },
  { day: 'Thu', new: 25, resolved: 20 },
  { day: 'Fri', new: 14, resolved: 18 },
];

const complaintTypes = [
  { name: 'Network Issue', value: 45, color: '#3B82F6' },
  { name: 'Hardware Failure', value: 30, color: '#EF4444' },
  { name: 'Video Loss', value: 15, color: '#F59E0B' },
  { name: 'Vandalism', value: 10, color: '#10B981' },
];

const vendorData = [
  { id: 1, vendor: 'SecureVision Ltd', region: 'North', slaBreach: 5, penalty: 2500, status: 'Pending Review' },
  { id: 2, vendor: 'EyeTech Solutions', region: 'South', slaBreach: 0, penalty: 0, status: 'Approved' },
  { id: 3, vendor: 'Global Sentinel', region: 'East', slaBreach: 12, penalty: 6000, status: 'Hold' },
];

const liveFeeds = [
  { id: 'WH-001', region: 'North', status: 'Online', lastPing: '2s ago' },
  { id: 'WH-002', region: 'North', status: 'Online', lastPing: '2s ago' },
  { id: 'WH-003', region: 'East', status: 'Offline', lastPing: '4h ago' },
  { id: 'WH-004', region: 'West', status: 'Online', lastPing: '5s ago' },
  { id: 'WH-005', region: 'South', status: 'Online', lastPing: '1s ago' },
  { id: 'WH-006', region: 'East', status: 'Weak Signal', lastPing: '1m ago' },
];

// --- Components ---

const Card = ({ title, value, subtext, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 mt-2">{value}</h3>
        <p className={`text-xs mt-1 font-medium ${subtext.includes('+') ? 'text-green-600' : 'text-slate-400'}`}>
          {subtext}
        </p>
      </div>
      <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
  </div>
);

export default function DashboardMain() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
     <Header/>
   
      {/* Main Content */}
      <main className="p-8 max-w-7xl mx-auto space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-slate-200 p-1 rounded-lg w-fit">
          {['overview', 'complaints', 'payments', 'live-view'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* --- TAB: OVERVIEW --- */}
        {activeTab === 'overview' && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card 
                title="Total Cameras" 
                value="3,450" 
                subtext="96% Online" 
                icon={Camera} 
                color="text-blue-600" 
              />
              <Card 
                title="Active Alerts" 
                value="12" 
                subtext="Requires Attention" 
                icon={AlertTriangle} 
                color="text-red-600" 
              />
              <Card 
                title="Avg Resolution Time" 
                value="28h" 
                subtext="-4h vs last month" 
                icon={Activity} 
                color="text-green-600" 
              />
              <Card 
                title="Projected Penalties" 
                value="$12,400" 
                subtext="Current Month" 
                icon={DollarSign} 
                color="text-purple-600" 
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Regional Uptime */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold mb-4">Regional Uptime & Complaints</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={regionalData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="uptime" fill="#10B981" name="Uptime %" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="complaints" fill="#EF4444" name="Active Tickets" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Ticket Trend */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold mb-4">Ticket Volume Trend (7 Days)</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={ticketTrend}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="new" stroke="#3B82F6" strokeWidth={3} name="New Tickets" />
                      <Line type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={3} name="Resolved" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        )}

        {/* --- TAB: COMPLAINTS --- */}
        {activeTab === 'complaints' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Complaint Categories */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-1">
              <h3 className="text-lg font-bold mb-4">Complaint Modes</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={complaintTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {complaintTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Ticket List */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
              <h3 className="text-lg font-bold mb-4">Recent Critical Tickets</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">Ticket ID</th>
                      <th className="px-4 py-3">Warehouse</th>
                      <th className="px-4 py-3">Issue</th>
                      <th className="px-4 py-3">SLA Status</th>
                      <th className="px-4 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium">#TK-4092</td>
                      <td className="px-4 py-3">WH-North-04</td>
                      <td className="px-4 py-3"><span className="text-red-600 font-medium">NVR Offline</span></td>
                      <td className="px-4 py-3"><span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs">Breached (-2h)</span></td>
                      <td className="px-4 py-3 text-blue-600 cursor-pointer hover:underline">Escalate</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium">#TK-4093</td>
                      <td className="px-4 py-3">WH-West-12</td>
                      <td className="px-4 py-3">Blurry Image</td>
                      <td className="px-4 py-3"><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs">Warning (4h left)</span></td>
                      <td className="px-4 py-3 text-blue-600 cursor-pointer hover:underline">View</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB: PAYMENTS --- */}
        {activeTab === 'payments' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">Vendor Payment & Performance (Monthly)</h3>
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                <FileText className="w-4 h-4" /> Export Report
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase text-sm">
                  <tr>
                    <th className="px-6 py-4">Vendor Name</th>
                    <th className="px-6 py-4">Region</th>
                    <th className="px-6 py-4">SLA Breaches</th>
                    <th className="px-6 py-4">Penalty Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {vendorData.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium">{v.vendor}</td>
                      <td className="px-6 py-4">{v.region}</td>
                      <td className="px-6 py-4 text-red-600 font-bold">{v.slaBreach}</td>
                      <td className="px-6 py-4">-${v.penalty}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          v.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          v.status === 'Hold' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {v.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB: LIVE VIEW --- */}
        {activeTab === 'live-view' && (
          <div className="space-y-6">
            <div className="flex gap-4 mb-4">
              <input type="text" placeholder="Search Warehouse ID..." className="border border-slate-300 rounded-lg px-4 py-2 w-full max-w-md focus:ring-2 focus:ring-blue-500 outline-none" />
              <button className="bg-slate-800 text-white px-4 py-2 rounded-lg">Filter Offline</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveFeeds.map((cam) => (
                <div key={cam.id} className="bg-black rounded-xl overflow-hidden shadow-lg relative group">
                  {/* Mock Video Placeholder */}
                  <div className="aspect-video bg-slate-900 flex items-center justify-center relative">
                     {cam.status === 'Online' ? (
                        <Video className="text-slate-700 w-12 h-12" />
                     ) : (
                        <div className="flex flex-col items-center">
                            <AlertTriangle className="text-red-500 w-10 h-10 mb-2" />
                            <span className="text-red-500 text-xs font-mono">NO SIGNAL</span>
                        </div>
                     )}
                     
                     {/* Overlay Stats */}
                     <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${cam.status === 'Online' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                        {cam.status}
                     </div>
                     <div className="absolute bottom-2 left-2 text-slate-400 text-xs">
                        Ping: {cam.lastPing}
                     </div>
                  </div>
                  
                  {/* Footer */}
                  <div className="bg-white p-3 flex justify-between items-center">
                    <div>
                        <h4 className="font-bold text-slate-800">{cam.id}</h4>
                        <p className="text-xs text-slate-500">{cam.region}</p>
                    </div>
                    <button className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded hover:bg-blue-100">
                        View Feed
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
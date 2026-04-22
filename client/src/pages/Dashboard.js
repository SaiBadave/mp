import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  UploadCloud, 
  Map, 
  MapPin, 
  Clock, 
  FileText,
  Search,
  Bell,
  UserCircle
} from 'lucide-react';
import DataUpload from "./DataUpload";
import DemandAnalysis from "./DemandAnalysis";
import CenterPlanning from "./CenterPlanning";
import Reports from "./Reports";
import Scheduling from "./Scheduling";

function DashboardHome() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 border-b pb-2">System Overview</h2>
        <p className="text-gray-500 mt-2">Key performance indicators for Aadhaar service distribution.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm font-medium text-gray-500 mb-1">Total Enrolments</p>
          <p className="text-3xl font-bold text-gray-900">234,891</p>
          <p className="text-sm text-green-600 mt-2 font-medium">+12.4% vs last week</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm font-medium text-gray-500 mb-1">High Demand Pincodes</p>
          <p className="text-3xl font-bold text-gray-900">1,247</p>
          <p className="text-sm text-green-600 mt-2 font-medium">+8.2% vs last week</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm font-medium text-gray-500 mb-1">Underserved Regions</p>
          <p className="text-3xl font-bold text-gray-900">342</p>
          <p className="text-sm text-red-600 mt-2 font-medium">-5.1% vs last week</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-sm font-medium text-gray-500 mb-1">Active Centers</p>
          <p className="text-3xl font-bold text-gray-900">4,891</p>
          <p className="text-sm text-green-600 mt-2 font-medium">+3.7% vs last week</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-64 flex items-center justify-center">
          <p className="text-gray-400 font-medium">Pincode-wise Demand Intensity Map</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-64 flex items-center justify-center">
          <p className="text-gray-400 font-medium">Top States by Demand Chart</p>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const location = useLocation();

  const menuItems = [
    { path: "/dash", icon: <LayoutDashboard className="w-5 h-5 mr-3" />, label: "Dashboard", exact: true },
    { path: "/dash/upload", icon: <UploadCloud className="w-5 h-5 mr-3" />, label: "Data Upload" },
    { path: "/dash/demand", icon: <Map className="w-5 h-5 mr-3" />, label: "Demand Analysis" },
    { path: "/dash/center", icon: <MapPin className="w-5 h-5 mr-3" />, label: "Center Planning" },
    { path: "/dash/scheduling", icon: <Clock className="w-5 h-5 mr-3" />, label: "Scheduling" },
    { path: "/dash/reports", icon: <FileText className="w-5 h-5 mr-3" />, label: "Reports" },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm z-10">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-bold text-blue-800 tracking-tight">Aadhaar Analytics</span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = item.exact 
              ? location.pathname === item.path 
              : location.pathname.includes(item.path);
              
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-3 py-2.5 rounded-lg transition-colors ${
                  isActive 
                    ? "bg-blue-50 text-blue-700 font-semibold" 
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            )
          })}
        </div>
        
        <div className="p-4 border-t border-gray-200 text-xs text-gray-400 font-medium">
          v1.0.0 (Admin)
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10 relative">
          <div className="flex-1 flex items-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                placeholder="Search pincodes, districts..."
              />
            </div>
          </div>
          <div className="ml-4 flex items-center md:ml-6 space-x-4">
            <button className="text-gray-400 hover:text-gray-500">
              <Bell className="h-6 w-6" />
            </button>
            <div className="flex items-center">
              <UserCircle className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-sm font-medium text-gray-700 hidden md:block">Admin User</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="upload" element={<DataUpload />} />
            <Route path="demand" element={<DemandAnalysis />} />
            <Route path="center" element={<CenterPlanning />} />
            <Route path="reports" element={<Reports />} />
            <Route path="scheduling" element={<Scheduling />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
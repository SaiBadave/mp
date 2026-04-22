import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { MapPin, TrendingUp, AlertTriangle, Target, Users, CheckCircle } from 'lucide-react';

function DemandAnalysis() {
  const [modelData, setModelData] = useState(null);

  useEffect(() => {
    // Fetch result from previous upload
    const stored = localStorage.getItem("modelResult");
    if (stored) {
      try {
        setModelData(JSON.parse(stored));
      } catch (e) {
        console.error("Invalid data in local storage", e);
      }
    }
  }, []);

  const COLORS = {
    High: '#ef4444', // Red
    Medium: '#eab308', // Yellow
    Low: '#22c55e', // Green
  };

  if (!modelData) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 m-8">
        <MapPin className="w-16 h-16 text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">No Data Available</h2>
        <p className="text-gray-500 mt-2 text-center max-w-lg">
          We need a dataset to run the demand analysis model. Please go back to the Data Upload page and submit a valid CSV or Excel file.
        </p>
      </div>
    );
  }

  const { summary, data } = modelData;

  // Prepare Pie Chart Data
  const pieData = [
    { name: 'High Demand', value: summary.high_demand_areas },
    { name: 'Medium Demand', value: summary.medium_demand_areas },
    { name: 'Low Demand', value: summary.low_demand_areas },
  ];

  return (
    <div className="p-8 w-full max-w-7xl mx-auto font-sans bg-gray-50 min-h-full">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 border-b pb-2">Demand Analysis & Optimization</h2>
          <p className="text-gray-500 mt-2">AI-driven actionable insights for Aadhaar center planning.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
          <span className="text-sm font-medium text-gray-600">Model Status: </span>
          <span className="text-sm font-bold text-green-600 flex items-center inline-flex ml-2">
            <CheckCircle className="w-4 h-4 mr-1" /> Trained
          </span>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
          <div className="bg-blue-100 p-3 rounded-full mr-4">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Areas Evaluated</p>
            <p className="text-2xl font-bold text-gray-900">{summary.total_rows}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-red-100 p-6 flex items-center">
          <div className="bg-red-100 p-3 rounded-full mr-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-red-800">High Demand Zones</p>
            <p className="text-2xl font-bold text-red-600">{summary.high_demand_areas}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-yellow-100 p-6 flex items-center">
          <div className="bg-yellow-100 p-3 rounded-full mr-4">
            <TrendingUp className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-yellow-800">Medium Demand Zones</p>
            <p className="text-2xl font-bold text-yellow-600">{summary.medium_demand_areas}</p>
          </div>
        </div>

        <div className="bg-blue-600 rounded-xl shadow-md p-6 flex items-center text-white">
          <div className="bg-blue-500 p-3 rounded-full mr-4 shadow-inner">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-blue-100">Total New Centers Req.</p>
            <p className="text-3xl font-bold">{summary.total_new_centers_needed}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Zone Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Zone Demand Distribution</h3>
          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => {
                    const status = entry.name.split(' ')[0];
                    return <Cell key={`cell-${index}`} fill={COLORS[status]} />
                  })}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {pieData.map((entry) => {
              const status = entry.name.split(' ')[0];
              return (
                <div key={entry.name} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: COLORS[status] }}
                    ></span>
                    <span className="text-sm font-medium text-gray-700">{entry.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{entry.value}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column - Map / Bar Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Area-wise Center Shortage</h3>
          <p className="text-sm text-gray-500 mb-6">Shortage = Predicted requirement vs existing capacity.</p>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 40 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="Area" 
                  angle={-45} 
                  textAnchor="end" 
                  height={80} 
                  tick={{ fontSize: 12, fill: '#6B7280' }} 
                />
                <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="Shortage" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.Demand_Zone]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DemandAnalysis;
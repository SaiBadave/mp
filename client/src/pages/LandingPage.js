import React from "react";
import { Link } from "react-router-dom";
import { Shield, ArrowRight, Activity, Map, BarChart3 } from 'lucide-react';

function Landing() {
  return (
    <div className="flex min-h-screen bg-gray-50 flex-col md:flex-row font-sans overflow-hidden">
      
      {/* Left Orange/Blue Panel - Feature Highlights */}
      <div className="w-full md:w-5/12 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-12 text-white flex flex-col justify-between relative shadow-2xl z-10 hidden md:flex">
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '30px 30px'}}>
        </div>

        <div>
          <div className="flex items-center space-x-3 mb-16">
            <Shield className="w-10 h-10 text-orange-400" />
            <span className="text-xl font-bold tracking-wider text-orange-50">UIDAI PLATFORM</span>
          </div>
          
          <h1 className="text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Aadhaar Center <br/>
            <span className="text-orange-400">Optimization System</span>
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed mb-12 max-w-sm">
            Data-driven intelligence to analyze demographic demand, determine center shortages, and optimize resource distribution across India.
          </p>

          <div className="space-y-6">
             <FeatureItem icon={<Activity className="text-orange-400"/>} text="Predictive Demand Analysis" />
             <FeatureItem icon={<Map className="text-orange-400"/>} text="Interactive Zone Mapping" />
             <FeatureItem icon={<BarChart3 className="text-orange-400"/>} text="Live Center Allocation Dashboard" />
          </div>
        </div>

        <div className="text-sm text-blue-300/80 font-medium tracking-wide">
          © 2026 UIDAI • Government of India • Ministry of Electronics & IT
        </div>
      </div>

      {/* Right Login/Action Panel */}
      <div className="w-full md:w-7/12 flex items-center justify-center p-8 relative">
        
        <div className="max-w-md w-full">
          <div className="text-center mb-10 md:hidden">
            <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900">Aadhaar Analytics</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-500 mb-8">Sign in to access the optimization dashboard.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="admin@uidai.gov.in" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  defaultValue="admin@uidai.gov.in"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-semibold text-gray-700">Password</label>
                  <span className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer font-medium">Forgot password?</span>
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  defaultValue="password"
                />
              </div>

              <div className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" defaultChecked />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </div>

              <Link to="/dash/upload" className="block w-full">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex justify-center items-center group">
                  Access Dashboard
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </form>
          </div>
          
          <div className="text-center mt-8 text-sm text-gray-400 md:hidden">
            © 2026 UIDAI • Government of India
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ icon, text }) {
  return (
    <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-white/10 w-fit pr-6 backdrop-blur-sm">
      {icon}
      <span className="font-medium text-white">{text}</span>
    </div>
  );
}

export default Landing;
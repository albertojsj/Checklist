import React from 'react';
import { ClipboardList } from 'lucide-react';
import { Outlet } from 'react-router-dom';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Sidebar / Info Section */}
      <div className="lg:w-5/12 xl:w-1/3 bg-[#1a2a3a] text-white p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-[#e74c3c] opacity-10 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-8">
            <div className="h-10 w-10 bg-[#e74c3c] rounded-lg flex items-center justify-center font-bold text-xl shadow-lg">M</div>
            <h1 className="text-2xl font-bold tracking-wider">MICD</h1>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Equipment Checklist System</h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Complete management of equipment inspections, maintenance records and compliance with access control and approvals.
            </p>
          </div>
        </div>

        <div className="mt-12 lg:mt-0 relative z-10">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <ClipboardList className="h-5 w-5" />
            <span>Secure Enterprise Access</span>
          </div>
          <p className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} MICD, S.A. All rights reserved.</p>
        </div>
      </div>

      {/* Form Content Area */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12 xl:p-24 overflow-y-auto">
        <div className="w-full max-w-md space-y-8">
          {children || <Outlet />}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
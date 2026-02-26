import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">Equipment Checklist Manager</span>
            <span className="mx-2">•</span>
            <span>Version 1.0.0</span>
          </div>
          <div className="text-sm text-slate-600">
            © {currentYear} Equipment Checklist. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
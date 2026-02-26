import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { 
  LayoutDashboard, 
  Plus, 
  ClipboardList, 
  CheckCircle, 
  HardHat, 
  Truck, 
  Users, 
  LogOut,
  X 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Sidebar = ({ className, mobileOpen, setMobileOpen }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const NavItem = ({ to, icon: Icon, children }) => (
    <NavLink
      to={to}
      onClick={() => setMobileOpen(false)}
      className={({ isActive }) => cn(
        "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 text-sm font-medium",
        isActive 
          ? "bg-[#2c3e50] text-white border-l-4 border-[#e74c3c]" 
          : "text-slate-300 hover:bg-[#243447] hover:text-white"
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{children}</span>
    </NavLink>
  );

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
      />

      {/* Sidebar Content */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#1a2a3a] text-white flex flex-col transition-transform duration-300 transform lg:transform-none shadow-xl lg:shadow-none",
        mobileOpen ? "translate-x-0" : "-translate-x-full",
        className
      )}>
        {/* Header */}
        <div className="p-6 border-b border-slate-700 relative">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="h-8 w-8 bg-[#e74c3c] rounded flex items-center justify-center font-bold text-white">M</div>
                <h1 className="text-xl font-bold tracking-wider">MICD</h1>
              </div>
              <h2 className="text-sm font-semibold text-slate-300">Equipment Checklist System</h2>
            </div>
            <button 
              onClick={() => setMobileOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <p className="mt-4 text-xs text-slate-400 leading-relaxed">
            Complete management of equipment inspections, maintenance records and compliance with access control and approvals.
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 sidebar-scroll">
          <NavItem to="/" icon={LayoutDashboard}>Dashboard</NavItem>
          
          {(user?.role === 'Operator' || user?.role === 'Supervisor' || user?.role === 'Admin') && (
            <NavItem to="/new" icon={Plus}>New Checklist</NavItem>
          )}

          <NavItem to="/history" icon={ClipboardList}>History</NavItem>

          {(user?.role === 'Supervisor' || user?.role === 'Admin') && (
            <NavItem to="/validations" icon={CheckCircle}>Validations</NavItem>
          )}

          {user?.role === 'Admin' && (
            <>
              <div className="pt-4 pb-2 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Administration
              </div>
              <NavItem to="/sectors" icon={HardHat}>Sectors</NavItem>
              <NavItem to="/machines" icon={Truck}>Machines</NavItem>
            </>
          )}

          <div className="pt-4 pb-2 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Account
          </div>
          <NavItem to="/profile" icon={Users}>Profile</NavItem>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700 bg-[#152230]">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-slate-300 hover:text-white hover:bg-[#243447]"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
          <div className="mt-4 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} MICD, S.A
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
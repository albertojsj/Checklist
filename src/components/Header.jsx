import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Menu, Bell, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ setMobileOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-slate-200 h-16 px-4 flex items-center justify-between shadow-sm sticky top-0 z-30">
      <div className="flex items-center">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-md"
        >
          <Menu className="h-6 w-6" />
        </button>
        
        {/* Breadcrumb Placeholder - Can be dynamic later */}
        <div className="hidden md:flex ml-4 text-sm text-slate-500">
          <span className="font-medium text-slate-900">System</span>
          <span className="mx-2">/</span>
          <span>Dashboard</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Language Selector Placeholder */}
        <Button variant="ghost" size="sm" className="hidden md:flex items-center space-x-2 text-slate-600">
          <Globe className="h-4 w-4" />
          <span>EN</span>
        </Button>

        {/* Notifications Placeholder */}
        <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-700">
          <Bell className="h-5 w-5" />
        </Button>

        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-2 ring-white hover:ring-slate-100">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#1a2a3a] text-white font-semibold shadow-md">
                  {user.name.charAt(0)}
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/profile')}>
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
};

export default Header;
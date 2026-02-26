import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import AuthLayout from '@/components/AuthLayout';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(formData.email, formData.password);
    
    if (result.success) {
      toast({ title: 'Welcome back!', description: 'Logged in successfully.' });
      navigate('/');
    } else {
      toast({ title: 'Error', description: result.message, variant: 'destructive' });
    }
  };

  const LoginForm = (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-[#1a2a3a]">Welcome Back</h2>
        <p className="mt-2 text-slate-500">Enter your credentials to access the dashboard</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 mt-8">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="h-12"
            required
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <a href="#" className="text-sm font-medium text-[#1a2a3a] hover:underline">Forgot password?</a>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="h-12"
            required
          />
        </div>

        <Button type="submit" className="w-full h-12 text-base bg-[#1a2a3a] text-white hover:bg-[#2c3e50] transition-colors">
          Sign In
        </Button>
      </form>

      <div className="text-center text-sm text-slate-500">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-[#e74c3c] hover:underline">
          Create an account
        </Link>
      </div>
    </div>
  );

  return <AuthLayout>{LoginForm}</AuthLayout>;
};

export default LoginPage;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const validate = () => {
    const e = {};
    if (!email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Email is invalid';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // TODO: connect API endpoint
      onLogin({ email, password });
    }
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full rounded-lg border ${errors.email ? 'border-red-400' : 'border-slate-200'} px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
          placeholder="you@example.com"
        />
        {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
        <div className="relative">
          <input
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full rounded-lg border ${errors.password ? 'border-red-400' : 'border-slate-200'} px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            placeholder="••••••••"
          />
          <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600">
            <Icon name={showPass ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
          </button>
        </div>
        {errors.password && <div className="text-xs text-red-600 mt-1">{errors.password}</div>}
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" className="rounded text-indigo-600" />
          Remember me
        </label>
        <Link to="/forgot-password" className="text-sm text-indigo-600 hover:underline">Forgot password?</Link>
      </div>
      <button type="submit" className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition">Sign In</button>
    </form>
  );
};

const SocialLoginOptions = ({ onSocial }) => (
  <div className="mt-6">
    <div className="relative flex items-center justify-center text-sm">
      <span className="absolute bg-white px-4 text-slate-500">Or continue with</span>
      <div className="w-full border-t border-slate-200"></div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-3">
      <button onClick={() => onSocial('google')} className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 active:scale-95 transition flex items-center justify-center gap-2">
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
        Google
      </button>
      <button onClick={() => onSocial('github')} className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 active:scale-95 transition flex items-center justify-center gap-2">
        <img src="https://github.githubassets.com/favicons/favicon.svg" alt="GitHub" className="w-5 h-5" />
        GitHub
      </button>
    </div>
  </div>
);

const SignUpCTA = () => (
  <div className="mt-6 text-center text-sm text-slate-600">
    Don’t have an account?{' '}
    <Link to="/signup" className="text-indigo-600 hover:underline font-medium">Sign up</Link>
  </div>
);

const Login = () => {
  const handleLogin = (credentials) => {
    // TODO: connect API endpoint
    console.log('Logging in with', credentials);
  };
  const handleSocial = (provider) => {
    // TODO: connect API endpoint
    console.log('Social login with', provider);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex flex-col">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-300 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>
      <header className="relative z-10 container mx-auto px-4 md:px-6 py-6 flex items-center justify-between">
        <div className="text-2xl font-bold text-indigo-600">CollabFlow</div>
        <Link to="/" className="text-sm text-slate-600 hover:text-indigo-600">← Back to Home</Link>
      </header>
      <main className="relative z-10 flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-soft p-8">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
              <p className="text-sm text-slate-600 mt-1">Sign in to your account to continue</p>
            </div>
            <LoginForm onLogin={handleLogin} />
            <SocialLoginOptions onSocial={handleSocial} />
            <SignUpCTA />
          </div>
        </div>
      </main>
      <footer className="relative z-10 text-center text-xs text-slate-500 py-6">
        © 2024 CollabFlow. All rights reserved.
      </footer>
    </div>
  );
};

export default Login;
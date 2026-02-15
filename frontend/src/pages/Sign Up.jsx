import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const RegistrationForm = ({ onNext }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const validate = () => {
    const e = {};
    if (!name) e.name = 'Name is required';
    if (!email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Email is invalid';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleNext = () => {
    if (validate()) onNext({ name, email, password });
  };
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={`w-full rounded-lg border ${errors.name ? 'border-red-400' : 'border-slate-200'} px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`} placeholder="Jane Doe" />
        {errors.name && <div className="text-xs text-red-600 mt-1">{errors.name}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full rounded-lg border ${errors.email ? 'border-red-400' : 'border-slate-200'} px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`} placeholder="you@example.com" />
        {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
        <div className="relative">
          <input type={showPass ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full rounded-lg border ${errors.password ? 'border-red-400' : 'border-slate-200'} px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500`} placeholder="••••••••" />
          <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600">
            <Icon name={showPass ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
          </button>
        </div>
        {errors.password && <div className="text-xs text-red-600 mt-1">{errors.password}</div>}
      </div>
      <button onClick={handleNext} className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center justify-center gap-2">
        Next <Icon name="ArrowRight" className="w-4 h-4" />
      </button>
    </div>
  );
};

const TeamCreation = ({ onNext }) => {
  const [teamName, setTeamName] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [errors, setErrors] = useState({});
  const validate = () => {
    const e = {};
    if (!teamName) e.teamName = 'Team name is required';
    if (!teamSize) e.teamSize = 'Team size is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleNext = () => {
    if (validate()) onNext({ teamName, teamSize });
  };
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Team Name</label>
        <input type="text" value={teamName} onChange={(e) => setTeamName(e.target.value)} className={`w-full rounded-lg border ${errors.teamName ? 'border-red-400' : 'border-slate-200'} px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`} placeholder="Acme Inc." />
        {errors.teamName && <div className="text-xs text-red-600 mt-1">{errors.teamName}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Team Size</label>
        <select value={teamSize} onChange={(e) => setTeamSize(e.target.value)} className={`w-full rounded-lg border ${errors.teamSize ? 'border-red-400' : 'border-slate-200'} px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}>
          <option value="">Select size</option>
          <option value="1-5">1-5 members</option>
          <option value="6-20">6-20 members</option>
          <option value="21-50">21-50 members</option>
          <option value="50+">50+ members</option>
        </select>
        {errors.teamSize && <div className="text-xs text-red-600 mt-1">{errors.teamSize}</div>}
      </div>
      <div className="flex gap-3">
        <button onClick={handleNext} className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center justify-center gap-2">
          Next <Icon name="ArrowRight" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const PricingSelection = ({ onSelect }) => {
  const [plan, setPlan] = useState('pro');
  const plans = [
    { id: 'starter', name: 'Starter', price: 0, desc: 'For small teams', features: ['Up to 3 projects', '5 GB storage', 'Community support'] },
    { id: 'pro', name: 'Pro', price: 12, desc: 'For growing teams', features: ['Unlimited projects', '100 GB storage', 'Priority support', 'Advanced analytics'], popular: true },
    { id: 'enterprise', name: 'Enterprise', price: 35, desc: 'For large orgs', features: ['Everything in Pro', 'SSO & SAML', 'Dedicated CSM', 'On-premise option'] }
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((p) => (
          <div
            key={p.id}
            onClick={() => setPlan(p.id)}
            className={`p-4 rounded-2xl border cursor-pointer transition ${plan === p.id ? 'border-indigo-600 shadow-lg' : 'border-slate-200 hover:border-indigo-300'}`}
          >
            {p.popular && <div className="text-xs bg-indigo-600 text-white px-2 py-1 rounded-full inline-block mb-2">Most Popular</div>}
            <div className="font-semibold text-slate-900">{p.name}</div>
            <div className="text-sm text-slate-500 mb-2">{p.desc}</div>
            <div className="text-2xl font-bold text-slate-900">${p.price}<span className="text-sm text-slate-500">/mo</span></div>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              {p.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Icon name="Check" className="w-4 h-4 text-green-600" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <button onClick={() => onSelect(plan)} className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center justify-center gap-2">
        Select Plan <Icon name="ArrowRight" className="w-4 h-4" />
      </button>
    </div>
  );
};

const TermsAgreement = ({ onAgree }) => {
  const [agreed, setAgreed] = useState(false);
  const handleAgree = () => {
    if (agreed) onAgree();
    else alert('Please accept the terms');
  };
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-700 max-h-32 overflow-y-auto">
        By signing up, you agree to our Terms of Service and Privacy Policy. You also consent to receive periodic updates and marketing communications.
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="rounded text-indigo-600" />
        I agree to the terms and conditions
      </label>
      <button onClick={handleAgree} className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center justify-center gap-2">
        Complete Sign Up <Icon name="Check" className="w-4 h-4" />
      </button>
    </div>
  );
};

const SignUp = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({});
  const nextStep = (newData) => {
    setData({ ...data, ...newData });
    setStep(step + 1);
  };
  const handleComplete = () => {
    // TODO: connect API endpoint
    console.log('Sign up data:', data);
    alert('Account created! Redirecting...');
  };
  const steps = [
    { id: 1, name: 'Account', component: <RegistrationForm onNext={nextStep} /> },
    { id: 2, name: 'Team', component: <TeamCreation onNext={nextStep} /> },
    { id: 3, name: 'Plan', component: <PricingSelection onSelect={nextStep} /> },
    { id: 4, name: 'Terms', component: <TermsAgreement onAgree={handleComplete} /> }
  ];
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
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-2xl shadow-soft p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                {steps.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step > i + 1 ? 'bg-green-100 text-green-700' : step === i + 1 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {step > i + 1 ? <Icon name="Check" className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={`text-sm ${step === i + 1 ? 'text-indigo-600 font-medium' : 'text-slate-500'}`}>{s.name}</span>
                    {i < steps.length - 1 && <div className={`flex-1 h-px mx-2 ${step > i + 1 ? 'bg-green-300' : 'bg-slate-200'}`} />}
                  </div>
                ))}
              </div>
            </div>
            {steps[step - 1].component}
            <div className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 hover:underline font-medium">Sign in</Link>
            </div>
          </div>
        </div>
      </main>
      <footer className="relative z-10 text-center text-xs text-slate-500 py-6">
        © 2024 CollabFlow. All rights reserved.
      </footer>
    </div>
  );
};

export default SignUp;
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import Dashboard from '@pages/Dashboard';
import Projects from '@pages/Projects';
import TeamChat from '@pages/Team Chat';
import Calendar from '@pages/Calendar';
import Login from '@pages/Login';
import SignUp from '@pages/Sign Up';
import AdminPanel from '@pages/Admin Panel';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/chat" element={<TeamChat />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/admin" element={<AdminPanel />} />
    </Routes>
  );
}
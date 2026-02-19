import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import SignUp from '@pages/SignUp';
import Login from '@pages/Login';
import Dashboard from '@pages/Dashboard';
import Profile from '@pages/Profile';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}
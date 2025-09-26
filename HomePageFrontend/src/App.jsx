// App.jsx
import React, { useEffect } from 'react';
// import { supabase } from '../supabaseClient'; 

import './style.css'; 
import { Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

import { supabase } from './supabaseClient'; 
// Importing Components
import Home from './Components/Home';
import About from './Components/About';
import Service from './Components/Service';
import Login from './Components/Login';
import SignupChoice from './Components/SignupChoice';
import SignupChoiceVendor from './Components/VendorSignup';
import SignupChoiceUser from './Components/UserSignup';
import ResetPassword from './Components/ResetPassword';
import ForgetPassword from './Components/ForgetPassword';
import VendorPage from './Components/VendorPage';
import UserPage from './Components/UserPage';

function App() {
useEffect(() => {
  console.log("Supabase URL:", import.meta.env.VITE_SUPABASE_URL);
  console.log("Supabase Key:", import.meta.env.VITE_SUPABASE_ANON_KEY);

  if (supabase) {
    console.log("✅ Supabase client created successfully");
  } else {
    console.error("❌ Supabase client failed to initialize");
  }
}, []);

  return (
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signupchoice" element={<SignupChoice />} />
        <Route path="/signupchoice/vendor" element={<SignupChoiceVendor />} />
        <Route path="/signupchoice/user" element={<SignupChoiceUser />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/vendor-dashboard" element={<VendorPage />} />
        <Route path="/user-dashboard" element={<UserPage />} />
      </Routes>
    </main>
  );
}

export default App;
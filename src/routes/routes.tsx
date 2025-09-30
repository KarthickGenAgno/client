import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from "../pages/home"
import About from '../pages/about';
import Contact from '../pages/contact';
import ThemePicker from '../theme/theme-configuration';
import Layout from '../layout/layout';  // Add this import

const RoutesComponent: React.FC = () => {
  return (
    <Routes>
      {/* Wrap all routes with Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/themes" element={<ThemePicker />} />
      </Route>
    </Routes>
  );
};

export default RoutesComponent;
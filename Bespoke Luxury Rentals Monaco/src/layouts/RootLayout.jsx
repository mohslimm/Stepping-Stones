import { motion } from 'framer-motion';
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ScrollProgressBar } from '../components/KineticPrimitives';

const RootLayout = () => {
  const location = useLocation();
  return (
    <div className="layout-client">
      <ScrollProgressBar color="#0284c7" />
      <Navbar />
      <main className="layout-client-main">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;

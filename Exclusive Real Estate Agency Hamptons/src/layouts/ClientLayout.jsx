import { motion } from 'framer-motion';
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ScrollProgressBar } from '../components/KineticPrimitives';

export const ClientLayout = () => {
  const location = useLocation();
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollProgressBar color="#2c7a7b" />
      <Navbar />
      <main className="flex-grow pt-0">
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

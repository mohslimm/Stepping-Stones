import { MotionConfig, motion } from 'framer-motion';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { Home, Discovery, Detail, Insights, About, Contact, AdminDashboard, AdminRoster, AdminEdit, AdminLeads } from './pages';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/AdminLayout';
import { ScrollProgressBar } from './components/KineticPrimitives';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="discovery" element={<Discovery />} />
            <Route path="detail" element={<Detail />} />
            <Route path="insights" element={<Insights />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="roster" element={<AdminRoster />} />
            <Route path="edit" element={<AdminEdit />} />
            <Route path="leads" element={<AdminLeads />} />
          </Route>
        </Routes>
      </Router>
    </MotionConfig>
  );
}

const PublicLayout = () => {
  const location = useLocation();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-cream)' }}>
      <ScrollProgressBar color="#b89246" />
      <Header />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ flex: 1 }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default App;

import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Sidebar from './components/Sidebar/Sidebar.jsx';
import BottomNav from './components/BottomNav/BottomNav.jsx';
import RouteBlur from './components/RouteBlur/RouteBlur.jsx';
import ToastContainer from './components/ToastContainer/ToastContainer.jsx';

import Dashboard from './pages/Dashboard/Dashboard.jsx';
import Identity from './pages/Identity/Identity.jsx';
import Travel from './pages/Travel/Travel.jsx';
import Finance from './pages/Finance/Finance.jsx';
import Housing from './pages/Housing/Housing.jsx';
import Work from './pages/Work/Work.jsx';
import Education from './pages/Education/Education.jsx';
import Services from './pages/Services/Services.jsx';
import Ecosystem from './pages/Ecosystem/Ecosystem.jsx';

import { useModal } from './context/ModalContext.jsx';
import ModalHost from './components/modals/ModalHost.jsx';

import styles from './App.module.css';

export default function App() {
  const location = useLocation();
  const [blurActive, setBlurActive] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const { openModal } = useModal();

  useEffect(() => {
    setBlurActive(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const t = setTimeout(() => setBlurActive(false), 380);
    return () => clearTimeout(t);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openModal('quickAction');
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openModal]);

  return (
    <div className={styles.appWrapper}>
      <RouteBlur active={blurActive} />
      <Sidebar expanded={sidebarExpanded} onToggle={() => setSidebarExpanded(e => !e)} />
      <main className={`${styles.mainContent} ${sidebarExpanded ? styles.shifted : ''}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/identity" element={<Identity />} />
          <Route path="/travel" element={<Travel />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/housing" element={<Housing />} />
          <Route path="/work" element={<Work />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
        </Routes>
      </main>
      <BottomNav />
      <ToastContainer />
      <ModalHost />
    </div>
  );
}

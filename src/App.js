import React, { useEffect, useState } from 'react'
import './App.css';
import Header from './components/header/Header';
import Home from './components/home/Home';
import About from './components/about/About';
import Skills from './components/skills/Skills';
import Services from './components/services/Services';
import Qualification from './components/qualification/Qualification';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import ScrollUp from './components/scrollup/ScrollUp';
import Work from './components/work/Work';
import AdminPortal from './pages/AdminPortal';

const isAdminLocation = () => {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return path.endsWith('/admin') || path.endsWith('/admin/') || hash.startsWith('#/admin');
};

const App = () => {
  const [isAdmin, setIsAdmin] = useState(isAdminLocation);

  useEffect(() => {
    const syncRoute = () => setIsAdmin(isAdminLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleBackToCv = () => {
    if (window.location.hash.toLowerCase().startsWith('#/admin')) {
      window.location.hash = '';
    } else if (window.location.pathname.toLowerCase().endsWith('/admin') || window.location.pathname.toLowerCase().endsWith('/admin/')) {
      const nextPath = window.location.pathname.replace(/\/admin\/?$/i, '') || '/';
      window.history.pushState({}, '', nextPath);
    }
    setIsAdmin(false);
  };

  if (isAdmin) {
    return <AdminPortal onBackToCv={handleBackToCv} />;
  }

  return (
    <>
      <Header/>

      <main className='main'>
        <Home/>
        <About/>
        <Skills/>
        <Services/>
        <Qualification/>
        <Work/>
        <Contact/>
      </main>
        <Footer/>
        <ScrollUp/>
    </>
  )
}

export default App

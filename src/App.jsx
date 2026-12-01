import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { logoutUser } from "./API/auth";
import ScrollToTop from "./components/ScrollToTop";
import { PublicLayout } from "./components/SiteChrome";
import { CmsProvider } from "./hooks/useCmsContent";
import { supabase } from "./lib/supabase";
import AboutPage from "./pages/AboutPage";
import AirPage from "./pages/AirPage";
import ClientsPage from "./pages/ClientsPage";
import ColdRoomsPage from "./pages/ColdRoomsPage";
import CommercialPage from "./pages/CommercialPage";
import ContactPage from "./pages/ContactPage";
import Dashboard from "./pages/Dashboard";
import HeatingPage from "./pages/HeatingPage";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import MechanicalPage from "./pages/MechanicalPage";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";
import ProjectsPage from "./pages/ProjectsPage";
import RefrigerationPage from "./pages/RefrigerationPage";
import ServicePage from "./pages/ServicePage";

export default function App() {
  const [userId, setUserId] = useState("");
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      setUserId(session?.user?.id || "");
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id || "");
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error(error);
    } finally {
      setUserId("");
    }
  };

  if (!authReady) {
    return <div className="boot">Opening.</div>;
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <CmsProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/refrigeration" element={<RefrigerationPage />} />
            <Route path="/refrigeration/cold-rooms" element={<ColdRoomsPage />} />
            <Route path="/refrigeration/commercial" element={<CommercialPage />} />
            <Route path="/mechanical" element={<MechanicalPage />} />
            <Route path="/mechanical/air-conditioning" element={<AirPage />} />
            <Route path="/mechanical/heating" element={<HeatingPage />} />
            <Route path="/service" element={<ServicePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/services" element={<Navigate to="/refrigeration" replace />} />
            <Route path="/work" element={<Navigate to="/projects" replace />} />
            <Route path="/careers" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/login" element={<Login onLogin={setUserId} />} />
          <Route
            path="/dashboard"
            element={userId ? <Dashboard userId={userId} onLogout={handleLogout} /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </CmsProvider>
    </BrowserRouter>
  );
}

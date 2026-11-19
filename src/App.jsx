import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { logoutUser } from "./API/auth";
import ScrollToTop from "./components/ScrollToTop";
import { PublicLayout } from "./components/SiteChrome";
import { CmsProvider } from "./hooks/useCmsContent";
import { supabase } from "./lib/supabase";
import AboutPage from "./pages/AboutPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import Dashboard from "./pages/Dashboard";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ServicesPage from "./pages/ServicesPage";
import WorkPage from "./pages/WorkPage";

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
    return <div className="boot">Opening the practice.</div>;
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <CmsProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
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

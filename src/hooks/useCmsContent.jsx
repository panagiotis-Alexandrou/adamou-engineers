import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getCmsContent } from "../API/cms";
import { localContent } from "../lib/cmsService";

const CmsContext = createContext(null);

export function CmsProvider({ children }) {
  const [content, setContent] = useState(() => localContent());
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    getCmsContent()
      .then((data) => {
        if (!mounted) return;
        setContent(data);
        setError(data.error || "");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message || "Could not load content.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      ...content,
      loading,
      error,
      ready: !loading,
    }),
    [content, error, loading]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCmsContent() {
  const context = useContext(CmsContext);
  if (!context) throw new Error("useCmsContent must be used within CmsProvider");
  return context;
}

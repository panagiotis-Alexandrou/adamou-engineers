import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const id = decodeURIComponent(hash.replace("#", ""));
    if (!id) {
      window.scrollTo(0, 0);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      const node = document.getElementById(id);
      if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo(0, 0);
    }, 80);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

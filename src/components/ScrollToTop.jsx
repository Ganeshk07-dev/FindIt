import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the top every time the URL path changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
import { useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const prevKey = useRef(location.key);

  useEffect(() => {
    if (location.key === prevKey.current) return;
    prevKey.current = location.key;

    // Fade out
    setPhase("out");
    const outTimer = setTimeout(() => {
      setDisplayChildren(children);
      setPhase("in");
      const inTimer = setTimeout(() => setPhase("idle"), 350);
      return () => clearTimeout(inTimer);
    }, 250);
    return () => clearTimeout(outTimer);
  }, [location.key, children]);

  const opacity =
    phase === "out" ? "opacity-0 translate-y-2" :
    phase === "in"  ? "opacity-0 translate-y-2" :
    "opacity-100 translate-y-0";

  return (
    <div
      className={`transition-all duration-300 ease-out ${opacity}`}
      style={{ willChange: "opacity, transform" }}
    >
      {displayChildren}
    </div>
  );
};

export default PageTransition;

"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionStage, setTransitionStage] = useState<"enter" | "exit">("enter");

  useEffect(() => {
    // When pathname change, fade out old content, then swap
    setTransitionStage("exit");
    const timeout = setTimeout(() => {
      setDisplayChildren(children);
      setTransitionStage("enter");
    }, 200);
    return () => clearTimeout(timeout);
  }, [pathname, children]);

  return (
    <main
      style={{
        opacity: transitionStage === "exit" ? 0 : 1,
        transform: transitionStage === "exit" ? "translateY(6px) scale(0.998)" : "translateY(0) scale(1)",
        transition: "opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {displayChildren}
    </main>
  );
}

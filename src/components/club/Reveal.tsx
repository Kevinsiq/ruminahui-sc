"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/** Añade la clase "is-in" cuando el elemento entra en pantalla (fade/slide-up o máscara). */
export function Reveal({
  as: Tag = "div",
  className = "reveal",
  children,
  id,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} id={id} className={`${className}${inView ? " is-in" : ""}`}>
      {children}
    </Tag>
  );
}

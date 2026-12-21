import { useEffect, useRef } from "react";
import "./derico-os.css";
import { markup } from "./markup";
import { mountDericoOS } from "./engine";

export default function DericoOS() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = markup;
    mountDericoOS();
  }, []);

  return <div ref={ref} />;
}

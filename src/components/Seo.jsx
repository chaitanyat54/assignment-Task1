import { useEffect } from "react";

export default function Seo({ title }) {
  useEffect(() => {
    document.title = title ? `${title} | Amrutam` : "Amrutam";
  }, [title]);

  return null;
}

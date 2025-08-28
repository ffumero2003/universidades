import { createContext, useContext, useEffect, useMemo, useState } from "react";

const api = "https://raw.githubusercontent.com/Hipo/university-domains-list/refs/heads/master/world_universities_and_domains.json";
const universityContext = createContext(null);

export function UniversityContext({ children }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState("asc"); 

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(api);
        if (!res.ok) throw new Error("no carga");
        const info = await res.json();
        setData(info);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);


  const countriesAsc = useMemo(() => {
    const set = new Set(data.map(d => d.country).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));
  }, [data]);


  const getAllPaises = useMemo(
    () => (order === "asc" ? countriesAsc : [...countriesAsc].reverse()),
    [countriesAsc, order]
  );

 
  const getUniByCountry = (country) => data.filter(u => u.country === country);

 
  const countryToCode = useMemo(() => {
    const m = new Map();
    for (const u of data) {
      const country = u.country?.trim();
      const code = u.alpha_two_code?.toLowerCase();
      if (country && code && !m.has(country)) m.set(country, code);
    }
    return m;
  }, [data]);

  
  const ascendingOrder = () => setOrder("asc");
  const descendingOrder = () => setOrder("desc");

  return (
    <universityContext.Provider
      value={{
        loading,
        error,
        data,
        getAllPaises,
        getUniByCountry,
        countryToCode,
        ascendingOrder,
        descendingOrder,
      }}
    >
      {children}
    </universityContext.Provider>
  );
}

export const useUniversity = () => {
  const ctx = useContext(universityContext);
  if (!ctx) throw new Error("useUniversity debe usarse dentro de <UniversityContext/>");
  return ctx;
};

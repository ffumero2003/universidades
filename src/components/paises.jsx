import { Link, useSearchParams } from "react-router-dom";
import { useUniversity } from "./context/universityContext";
import Pagination from "@mui/material/Pagination";
import { useState } from "react";

const pageLength = 30;

export default function Paises() {
  const { loading, error, getAllPaises, countryToCode, ascendingOrder, descendingOrder } = useUniversity();
  const [sp, setSp] = useSearchParams();
  const [active, setActive] = useState(null);

  const page = Math.max(1, Number(sp.get("page") || 1));
  const totalPages = Math.max(1, Math.ceil(getAllPaises.length / pageLength));
  const start = (page - 1) * pageLength;
  const items = getAllPaises.slice(start, start + pageLength);

  if (loading) return <p>Cargando…</p>;
  if (error) return <p>Error: {error}</p>;

  const handleAsc = () => {
    ascendingOrder();
    setSp({ page: "1" });
    setActive("ascend");
  };
  const handleDesc = () => {
    descendingOrder();
    setSp({ page: "1" });
    setActive("descend");
  };

  return (
    <div className="min-h-[70vh] p-4 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-[900px] flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold">Paises</h1>
        <div className="flex gap-2">
          <button
            onClick={handleDesc}
            className={`px-3 py-1 border rounded ${active === "descend" ? "font-semibold" : ""}`}
          >
            Descending
          </button>
          <button
            onClick={handleAsc}
            className={`px-3 py-1 border rounded ${active === "ascend" ? "font-semibold" : ""}`}
          >
            Ascending
          </button>
        </div>
      </div>

      {/* Lista */}
      <div className="mt-4 w-full max-w-[900px] border rounded flex flex-col max-h-[60vh] overflow-y-auto">
        {items.map((country) => {
          const code = countryToCode.get(country);
          return (
            <div key={country} className="flex justify-between items-center p-2 border-b">
              <Link to={`/${encodeURIComponent(country)}`} className="hover:underline">
                {country}
              </Link>
              {code ? (
                <img src={`https://flagcdn.com/24x18/${code}.png`} alt={`Bandera de ${country}`} />
              ) : (
                <span className="text-xs">Sin bandera</span>
              )}
            </div>
          );
        })}

        <div className="p-2 flex justify-center">
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, p) => setSp({ page: String(p) })}
            size="small"
          />
        </div>
      </div>
    </div>
  );
}

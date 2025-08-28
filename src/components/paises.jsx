import { Link, useSearchParams } from "react-router-dom";
import { useUniversity } from "./context/universityContext";
import Pagination from "@mui/material/Pagination";
import { useState } from "react";

const pageLength = 30;

export default function Paises() {
  const { loading, error, getAllPaises, countryToCode, ascendingOrder, descendingOrder } = useUniversity();
  const [sp, setSp] = useSearchParams();
  const [active, setActive] = useState(null)

  const page = Math.max(1, Number(sp.get("page") || 1));
  const totalPages = Math.max(1, Math.ceil(getAllPaises.length / pageLength));
  const start = (page - 1) * pageLength;
  const items = getAllPaises.slice(start, start + pageLength);

  if (loading) return <p>Cargando…</p>;
  if (error) return <p>Error: {error}</p>;

  const handleAsc = () => {
    ascendingOrder();
    setSp({ page: "1" });
    setActive("ascend")
  };
  const handleDesc = () => {
    descendingOrder();
    setSp({ page: "1" });
    setActive("descend")
  };

  

  return (
    <div className="h-full p-4 flex flex-col justify-center items-center">
      <div className="py-2 w-1/2 flex justify-between items-center">
        <h1 className="text-4xl font-bold ">Paises</h1>
        <div className="flex gap-2">
          <button onClick={handleDesc} className={`px-3 py-1 border border-gray-300 rounded-lg hover:shadow-lg transition-all duration-300 ${active === "descend" ? "bg-black text-white" : ""}`}>Descending</button>
          <button onClick={handleAsc} className={`px-3 py-1 border border-gray-300 rounded-lg hover:shadow-lg transition-all duration-300 ${active === "ascend" ? "bg-black text-white" : ""}`}>Ascending</button>
        </div>
      </div>

      <div className="border border-gray-300 rounded flex flex-col max-h-[50vh] overflow-y-auto w-1/2 shadow-lg">
        {items.map((country) => {
          const code = countryToCode.get(country);
          return (
            <div key={country} className="flex justify-between items-center p-2">
              <Link to={`/${encodeURIComponent(country)}`} className="hover:underline transition-all duration-500">
                {country}
              </Link>
              {code ? (
                <img
                  src={`https://flagcdn.com/24x18/${code}.png`}
                  alt={`Bandera de ${country}`}
                />
              ) : (
                <span className="text-xs text-gray-500">Sin bandera</span>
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

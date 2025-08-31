import { useParams, Link } from "react-router-dom";
import { useUniversity } from "./context/universityContext";

export default function PaisesDetalle() {
  const { country: raw } = useParams();
  const country = decodeURIComponent(raw || "");
  const { loading, error, getUniByCountry, countryToCode } = useUniversity();

  if (loading) return <p>Cargando..</p>;
  if (error) return <p>Error: {error}</p>;

  const universities = getUniByCountry(country);
  const code = countryToCode.get(country);

  return (
    <div className="min-h-[70vh] p-4 flex flex-col items-center gap-5">
      {code && (
        <img
          src={`https://flagcdn.com/32x24/${code}.png`}
          alt={`Bandera de ${country}`}
          width="32"
          height="32"
        />
      )}

      <div className="flex flex-col items-center gap-2">
        <h1 className="font-bold text-2xl sm:text-3xl">{country}</h1>
        <p>Total: {universities.length} universities</p>
      </div>

      {universities.length === 0 ? (
        <p>No hay universidades para este país</p>
      ) : (
        <div className="max-h-[65vh] overflow-y-auto overflow-x-auto w-full max-w-[1000px]">
          <table className="min-w-full text-sm border">
            <thead className="sticky top-0">
              <tr>
                <th className="px-2 py-1 border">Nombre</th>
                <th className="px-2 py-1 border">Pagina Web</th>
                <th className="px-2 py-1 border">Estado</th>
                <th className="px-2 py-1 border">Dominio</th>
              </tr>
            </thead>
            <tbody>
              {universities.map((u, i) => (
                <tr key={i}>
                  <td className="px-2 py-1 border">{u.name}</td>
                  <td className="px-2 py-1 border">
                    {u.web_pages?.map((item, j) => (
                      <a key={j} href={item} target="_blank" rel="noreferrer">
                        {item}
                      </a>
                    ))}
                  </td>
                  <td className="px-2 py-1 border">{u["state-province"] || "N/A"}</td>
                  <td className="px-2 py-1 border">
                    {u.domains.map((item, k) => (
                      <a key={k} href={`https://${item}`} target="_blank" rel="noreferrer">
                        {item}
                      </a>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link to="/" className="border px-4 py-2 rounded">
        Volver a países
      </Link>
    </div>
  );
}

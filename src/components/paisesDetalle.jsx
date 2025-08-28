import { useParams, Link } from "react-router-dom";
import { useUniversity } from "./context/universityContext";

export default function PaisesDetalle(){
  const { country: raw } = useParams(); 
  const country = decodeURIComponent(raw || "")
  const  { loading, error, getUniByCountry, countryToCode } = useUniversity();

  if(loading) return <p>Cargando..</p>
  if(error) return <p>Error: {error}</p>

  const universities = getUniByCountry(country)
  const code = countryToCode.get(country)



  return(
    <div className="flex  flex-col  justify-center items-center gap-5 h-full">
      {code && (
        <img src={`https://flagcdn.com/32x24/${code}.png`} 
            alt={`Bandera de ${country}`}
            width="32"
            height="32" />
      )}
      <div className="flex  flex-col  justify-center items-center gap-5">
        <h1 className="font-bold text-3xl">{country}</h1>
        <p>Total: {universities.length} universities</p>
      </div>
      


      {universities.length === 0 ? (
        <p>no hay universidades para este pais</p>
      ) : (
        <div className="max-h-[60vh] overflow-y-auto overflow-x-auto shadow-lg">
          <table className="min-w-full border border-gray-300 text-sm ">
            <thead className="bg-gray-100 sticky top-0 z-10">
              <tr>
                <th className="px-4 py-2 border border-gray-300">Nombre</th>
                <th className="px-4 py-2 border border-gray-300">Pagina Web</th>
                <th className="px-4 py-2 border border-gray-300">Estado</th>
                <th className="px-4 py-2 border border-gray-300">Dominio</th>
              </tr>
            </thead>
            <tbody>
              {universities.map((u, i) => (
                <tr key={i} >
                  <td className="px-4 py-2 border border-gray-300">{u.name}</td>
                  <td className="px-4 py-2 border border-gray-300">
                    {u.web_pages?.map((item, j) => (
                       <a key={j} href={item} target="_blank" rel="noreferrer">
                         {item}
                       </a>
                     ))}
                  </td>
                  <td className="px-4 py-2 border border-gray-300">{u["state-province"] || "N/A"}</td>
                  <td className="px-4 py-2 border border-gray-300">
                    {u.domains.map((item, i) => (
                      <a key={i}
                        target="_blank"
                        >{item}</a>
                  ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
        </div>
      )}
      <Link to="/" className="border px-4 py-2">
              Volver a paises
      </Link>
    </div>
  )
}
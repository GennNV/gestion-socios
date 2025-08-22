import { useState } from "react";
import useSocios from "../context/socios/useSocios";
import InputSocios from "../components/InputSocios";
import { Link } from "react-router-dom";
import { useQueryParams } from "../hooks/useQueryParams";

export default function SociosList() {
  const { socios } = useSocios();
  const [search, setSearch] = useState({ apellido: "", status: "" });
  const { setParam } = useQueryParams();
  const handleSearch = (e) => {
    setSearch({ ...search, [e.target.name]: e.target.value });
    setParam(e.target.name, e.target.value);
  };

  const filteredSocios = socios.filter((socio) => {
    const matchesApellido = socio.apellido
      .toLowerCase()
      .startsWith(search.apellido.toLowerCase());

    const matchesStatus =
      !search.status ||
      (search.status === "ACT" && socio.estado === "ACT") ||
      (search.status === "BAJ" && socio.estado === "BAJ");

    return matchesApellido && matchesStatus;
  });

  return (
    <div>
      <InputSocios
        search={search.apellido}
        setSearch={handleSearch}
        status={search.status}
      />
      <ul className="flex flex-col gap-2 text-white w-[600px] overflow-y-scroll h-[600px] text-xl">
        {filteredSocios.map((socio) => (
          <li key={socio.id}>
            <Link to={`/SociosDetails/${socio.id}`}>
              {socio.apellido} {socio.nombre}
            </Link>
            <span className="text-sm">{socio.estado}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

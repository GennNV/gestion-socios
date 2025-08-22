import SociosContext from "./SociosContext";
import data from "../../data/socios.json";
import { useLocalStorage } from "../../hooks/useLocalStorage";

export default function SociosProvider({ children }) {
  const [socios, setSocios] = useLocalStorage("socios", data);

  const getSocio = (id) => {
    return socios.find((socio) => socio.id === id);
  };

  const changeStatus = (id, estado) => {
    setSocios(
      socios.map((socio) =>
        socio.id === id
          ? { ...socio, estado: estado === "ACT" ? "BAJ" : "ACT" }
          : socio
      )
    );
  };

  return (
    <>
      <SociosContext.Provider value={{ socios, getSocio, changeStatus }}>
        {children}
      </SociosContext.Provider>
    </>
  );
}

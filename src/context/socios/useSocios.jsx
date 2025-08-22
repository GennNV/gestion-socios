import { useContext } from "react";
import SociosContext from "./SociosContext";

export default function useSocios() {
  const { socios, getSocio, changeStatus } = useContext(SociosContext);
  return { socios, getSocio, changeStatus };
}

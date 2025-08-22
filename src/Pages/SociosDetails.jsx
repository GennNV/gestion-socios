import React from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import useSocios from "../context/socios/useSocios";

export default function SociosDetails() {
  const { id } = useParams();
  const { getSocio, changeStatus } = useSocios();
  const socio = getSocio(parseInt(id));

  if (!socio) {
    return <div className="text-white">Socio no encontrado</div>;
  }

  return (
    <>
      <Link
        to="/"
        className="text-white text-xl border-2 border-white rounded-md p-2 hover:bg-white hover:text-black transition-all duration-300"
      >
        Volver
      </Link>
      <h2 className="text-2xl font-bold text-white mb-5 mt-5">SociosDetails</h2>
      <p className="text-white text-xl mb-5">
        <label htmlFor="nombre" className="font-bold">
          Nombre:
        </label>{" "}
        {socio.nombre}
      </p>
      <p className="text-white text-xl mb-5">
        <label htmlFor="nroSocio" className="font-bold">
          NroSocio:
        </label>{" "}
        {socio.nroSocio}
      </p>
      <p className="text-white text-xl mb-5">
        <label htmlFor="sexo" className="font-bold">
          Sexo:
        </label>{" "}
        {socio.sexo}
      </p>
      <p className="text-white text-xl mb-5">
        <label htmlFor="fechaNacimiento" className="font-bold">
          FechaNacimiento:
        </label>{" "}
        {socio.fechaNacimiento}
      </p>
      <p className="text-white text-xl mb-5">
        <label htmlFor="tipoUsuario" className="font-bold">
          TipoUsuario:
        </label>{" "}
        {socio.tipoUsuario}
      </p>
      <p className="text-white text-xl mb-5">
        <label htmlFor="telefono" className="font-bold">
          Telefono:
        </label>{" "}
        {socio.telefono}
      </p>
      <p className="text-white text-xl mb-5">
        <label htmlFor="mail" className="font-bold">
          Mail:
        </label>{" "}
        {socio.mail}
      </p>
      <p className="text-white text-xl mb-10">
        <label htmlFor="estado" className="font-bold">
          Estado:
        </label>{" "}
        {socio.estado}
      </p>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md mr-5 hover:bg-blue-600 transition-all duration-300 cursor-pointer"
        onClick={() => {
          changeStatus(socio.id, socio.estado);
        }}
      >
        {socio.estado === "ACT" ? "Dar de baja" : "Dar de alta"}
      </button>
      <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-all duration-300 cursor-pointer">
        Eliminar
      </button>
    </>
  );
}

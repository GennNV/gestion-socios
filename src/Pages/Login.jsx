import React, { useState } from "react";
import { useSession } from "../hooks/useSession";
import socios from "../data/socios.json";
import { toast } from "react-toastify";

export default function Login() {
  const { login } = useSession();
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const handleLogin = () => {
    const socio = socios.find((s) => s.nroSocio.trim() === loginData.username);

    if (socio && socio.clave.trim() === loginData.password) {
      login(socio);
    } else {
      toast.error("Nro de Socio o Clave incorrectos");
      setLoginData({ username: "", password: "" });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold text-white mb-10">Login</h1>
      <input
        type="text"
        placeholder="Número de Socio"
        className="border-2 border-white rounded-md p-2 mb-5 w-[300px] h-[50px] bg-white"
        value={loginData.username}
        onChange={(e) =>
          setLoginData({ ...loginData, username: e.target.value })
        }
      />
      <input
        type="password"
        placeholder="Clave"
        className="border-2 border-white rounded-md p-2 mb-5 w-[300px] h-[50px] bg-white"
        value={loginData.password}
        onChange={(e) =>
          setLoginData({ ...loginData, password: e.target.value })
        }
      />
      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all duration-300 cursor-pointer"
      >
        Iniciar sesión
      </button>
    </div>
  );
}

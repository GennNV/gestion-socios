import { useSession } from "../hooks/useSession";
import { Link, Navigate } from "react-router-dom";
export default function ProtectedRoute({ children }) {
  const { isLogged, logout } = useSession(true);

  if (!isLogged) {
    return <Navigate to="/Login" />;
  }

  return (
    <>
      <header className="flex justify-between items-center gap-2 mb-3">
        <div className="text-3xl font-bold text-white">
          <Link to="/">Socios ADM</Link>
        </div>
        <button
          onClick={() => logout()}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-all duration-300 cursor-pointer mt-5"
        >
          Log Out
        </button>
      </header>
      {children}
    </>
  );
}

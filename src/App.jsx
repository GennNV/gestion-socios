import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./layout/ProtectedRoute";
import SociosList from "./Pages/SociosList";
import SociosDetails from "./Pages/SociosDetails";
import Login from "./Pages/Login";

function App() {
  return (
    <>
      <div className="container mx-auto">
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <SociosList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/SociosDetails/:id"
              element={
                <ProtectedRoute>
                  <SociosDetails />
                </ProtectedRoute>
              }
            />
            <Route path="/Login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;

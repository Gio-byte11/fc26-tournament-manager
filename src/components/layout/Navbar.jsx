import { FaBars } from "react-icons/fa";

import { logout } from "../../services/authService";

function Navbar({ collapsed, setCollapsed }) {

  const handleLogout =
    async () => {

      await logout();

      window.location =
        "/login";

    };

  return (
    <div className="fc26-navbar">

      <button
        className="btn"
        style={{
          background: "#D4AF37",
          color: "#000",
        }}
        onClick={() =>
          setCollapsed(!collapsed)
        }
      >
        <FaBars />
      </button>

      <h5
        className="ms-3 mb-0 fc26-title"
      >
        COPA DE SELECCIONES FC26
      </h5>

      <div className="ms-auto">
        <span
          style={{
            color: "#D4AF37",
          }}
        >
          🏆 Primera Edición
        </span>
        
      </div>
    
      <button
        className="btn btn-outline-light"
        onClick={handleLogout}
      >
        Cerrar Sesión
      </button>

    </div>
  );
}

export default Navbar;
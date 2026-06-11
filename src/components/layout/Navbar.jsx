import { FaBars } from "react-icons/fa";

function Navbar({ collapsed, setCollapsed }) {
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

    </div>
  );
}

export default Navbar;
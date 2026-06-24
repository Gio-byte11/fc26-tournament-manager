import { NavLink } from "react-router-dom";

import {
  FaChartBar,
  FaUsers,
  FaDice,
  FaLayerGroup,
  FaFutbol,
  FaMedal,
  FaTv,
  FaTrophy,
  FaCalendarAlt,
} from "react-icons/fa";

function Sidebar({ collapsed }) {

  const menu = [
    {
      name: "Dashboard",
      icon: <FaChartBar />,
      path: "/",
    },
    {
      name: "Participantes",
      icon: <FaUsers />,
      path: "/participants",
    },
    {
      name: "Sorteo",
      icon: <FaDice />,
      path: "/draw",
    },
    {
      name: "Grupos",
      icon: <FaLayerGroup />,
      path: "/groups",
    },
    {
      name: "Calendario",
      icon: <FaCalendarAlt />,
      path: "/calendar",
    },
    {
      name: "Resultados",
      icon: <FaFutbol />,
      path: "/matches",
    },
    {
      name: "Posiciones",
      icon: <FaChartBar />,
      path: "/standings",
    },
    {
      name: "Eliminatorias",
      icon: <FaMedal />,
      path: "/knockout",
    },
    {
      name: "Pantalla TV",
      icon: <FaTv />,
      path: "/screen",
    },
  ];

  return (
    <div
      className="fc26-sidebar"
      style={{
        width: collapsed ? "70px" : "260px",
      }}
    >
      <div className="fc26-sidebar-header">
        <FaTrophy size={22} />

        {!collapsed && (
          <span className="ms-2 fw-bold">
            FC26
          </span>
        )}
      </div>

      <div className="mt-2">

        {menu.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `fc26-link ${isActive ? "active" : ""}`
            }
          >
            {item.icon}

            {!collapsed && (
              <span>{item.name}</span>
            )}

          </NavLink>

        ))}

      </div>
    </div>
  );
}

export default Sidebar;
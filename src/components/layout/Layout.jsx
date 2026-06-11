import { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {

  const location = useLocation();

  const isScreen =
  location.pathname === "/screen";

  const [collapsed, setCollapsed] =
    useState(true);

  useEffect(() => {

    const saved =
      localStorage.getItem(
        "sidebarCollapsed"
      );

    if (saved !== null) {
      setCollapsed(
        JSON.parse(saved)
      );
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "sidebarCollapsed",
      JSON.stringify(collapsed)
    );

  }, [collapsed]);

  return (
    <div className="app-layout">

      {!isScreen && <Sidebar collapsed={collapsed}/>}
      

      <div className="main-content" style={{
      marginLeft:
        isScreen
          ? 0
          : undefined,
    }}>

      {!isScreen && <Navbar collapsed={collapsed}
          setCollapsed={setCollapsed} />}
      

        <div className="content">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Layout;
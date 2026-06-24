import {Routes, Route } from "react-router-dom";

import Layout from "../components/layout/Layout";
import Dashboard from "../pages/Dashboard";
import Participants from "../pages/Participants";
import Draw from "../pages/Draw";
import Groups from "../pages/Groups";
import Matches from "../pages/Matches";
import Standings from "../pages/Standings";
import Knockout from "../pages/Knockout";
import Screen from "../pages/Screen";
import Calendar from "../pages/Calendar";
import Login from "../pages/Login";
import ProtectedRoute from "../components/ProtectedRoute";

function AppRouter() {
  return (
      <Routes>
        <Route path="/" element={<ProtectedRoute><Layout> <Dashboard /> </Layout></ProtectedRoute> } />
        <Route path="/participants" element={<ProtectedRoute><Layout><Participants /></Layout></ProtectedRoute>} />
        <Route path="/draw" element={<ProtectedRoute><Layout><Draw /></Layout></ProtectedRoute>} />
        <Route path="/groups" element={<Layout><Groups /></Layout>} />
        <Route path="/matches" element={<Layout><Matches /></Layout>} />
        <Route path="/standings" element={<ProtectedRoute><Layout><Standings /></Layout></ProtectedRoute>} />
        <Route path="/knockout" element={<ProtectedRoute><Layout><Knockout /></Layout></ProtectedRoute>} />
        <Route path="/screen" element={<ProtectedRoute><Layout><Screen /></Layout></ProtectedRoute>} />
        <Route path="/calendar" element={<ProtectedRoute><Layout><Calendar /></Layout></ProtectedRoute>}/>
        <Route path="/login" element={<Login />}/>
      </Routes>
    
  );
}

export default AppRouter;
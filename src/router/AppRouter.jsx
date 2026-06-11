import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../components/layout/Layout";
import Dashboard from "../pages/Dashboard";
import Participants from "../pages/Participants";
import Draw from "../pages/Draw";
import Groups from "../pages/Groups";
import Matches from "../pages/Matches";
import Standings from "../pages/Standings";
import Knockout from "../pages/Knockout";
import Screen from "../pages/Screen";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Layout> <Dashboard /> </Layout>} />
        <Route path="/participants" element={<Layout><Participants /></Layout>} />
        <Route path="/draw" element={<Layout><Draw /></Layout>} />
        <Route path="/groups" element={<Layout><Groups /></Layout>} />
        <Route path="/matches" element={<Layout><Matches /></Layout>} />
        <Route path="/standings" element={<Layout><Standings /></Layout>} />
        <Route path="/knockout" element={<Layout><Knockout /></Layout>} />
        <Route path="/screen" element={<Layout><Screen /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
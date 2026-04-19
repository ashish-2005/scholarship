import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Universities from "./pages/Universities";
import Scholarships from "./pages/Scholarships";
import Compare from "./pages/Compare";
import Profile from "./pages/Profile";
import Layout from "./components/Layout";
import SOP from "./pages/SOP";
import LOR from "./pages/LOR";

export default function App() {
  return (
    <Routes>

      {/* Landing Page */}
      <Route path="/" element={<Landing />} />

      {/* Pages with Layout */}
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      <Route
        path="/universities"
        element={
          <Layout>
            <Universities />
          </Layout>
        }
      />

      <Route
        path="/scholarships"
        element={
          <Layout>
            <Scholarships />
          </Layout>
        }
      />

      <Route
        path="/compare"
        element={
          <Layout>
            <Compare />
          </Layout>
        }
      />

      <Route
        path="/profile"
        element={
          <Layout>
            <Profile />
          </Layout>
        }
      />
<Route path="/sop" element={<Layout><SOP /></Layout>} />
<Route path="/lor" element={<Layout><LOR /></Layout>} />
    </Routes>
  );
}
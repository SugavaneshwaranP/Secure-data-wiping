import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import './App.css';
import './index.css';

// Components for dashboard routes
import Logs from "./pages/Logs";
import Wipe from "./pages/Wipe";
import Certificates from "./pages/Certificates";

// Extra advanced pages
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Support from "./pages/Support";
import Overview from "./pages/Overview";
import Devices from "./pages/Devices";
function App() {
  return (

    
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Home />} />

        {/* Dashboard wrapper */}
         
        <Route path="/dashboard" element={<Dashboard />}>
          {/* Nested routes inside Dashboard */}
          <Route index element={<Overview />} />
          <Route path="devices" element={<Devices />} />
          <Route path="logs" element={<Logs />} />
          <Route path="wipe" element={<Wipe />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

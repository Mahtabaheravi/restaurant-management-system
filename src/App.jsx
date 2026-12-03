
import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
// import Dashboard from "./pages/Dashboard";
// import Orders from "./pages/Orders";
// import Kitchen from "./pages/Kitchen";
// import Menu from "./pages/Menu";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        {/* <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/kitchen" element={<Kitchen />} />
        <Route path="/menu" element={<Menu />} /> */}
      </Routes>
    </MainLayout>
  );
}

export default App;

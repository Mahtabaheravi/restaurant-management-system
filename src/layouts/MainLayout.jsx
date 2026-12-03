
import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <div className="app-layout">

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <main className="main-content">

        {/* Mobile Header */}
        <div className="md:hidden flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="w-10 h-10 flex items-center justify-center bg-white border border-border rounded-lg"
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>

          <h1 className="text-lg font-bold text-charcoal">
            Ziyafat
          </h1>
        </div>

        {children}

      </main>
    </div>
  );
}

export default MainLayout;

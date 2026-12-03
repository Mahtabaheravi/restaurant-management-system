import { LayoutDashboard, ShoppingCart, ChefHat,
  Utensils, CalendarDays, Package, Users, UserRound,
  Wallet, BarChart3, Settings, LogOut, X
} from "lucide-react";

import { NavLink } from "react-router-dom";
const sections = [
  {
    title: "OVERVIEW",
    items: [{ title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { title: "Analytics", path: "/analytics", icon: BarChart3 }]
  },
  {
    title: "OPERATIONS",
    items: [ { title: "Orders", path: "/orders", icon: ShoppingCart, badge: "8" },
      { title: "Kitchen", path: "/kitchen", icon: ChefHat },
      { title: "Menu", path: "/menu", icon: Utensils },
      { title: "Tables & Reservations", path: "/tables", icon: CalendarDays }]
  },
  {
    title: "MANAGEMENT",
    items: [ { title: "Inventory", path: "/inventory", icon: Package },
      { title: "Staff", path: "/staff", icon: Users },
      { title: "Customers", path: "/customers", icon: UserRound }]
  },
  {
    title: "BUSINESS",
    items: [ { title: "Finance", path: "/finance", icon: Wallet },
      { title: "Reports", path: "/reports", icon: BarChart3 }]
  }
];
function Sidebar({ onLogout, isOpen = false, onClose,
  user = {
    name: "Admin User",
    role: "Administrator"
  }
}) {
  const initial = user.name?.charAt(0).toUpperCase() || "A";
  const linkClass = ({ isActive }) => `nav-link flex items-center gap-3 px-3 py-3 rounded-lg text-[13px] font-medium transition-all duration-200
    ${ isActive ? "bg-primary text-white shadow-sm" : "text-gray hover:bg-primary-light hover:text-primary"}`;

  return (
    <>
      {isOpen && ( <div className="fixed inset-0 bg-black/40 z-[1000] md:hidden"
          onClick={onClose} />
      )}
      <aside className={` sidebar flex flex-col px-4 py-6 bg-white text-charcoal ${isOpen ? "sidebar-open" : ""} `}>

      
        <div className="flex items-center gap-3 px-2 mb-8 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-sm">
            <Utensils size={23} className="text-white" />
          </div>
          <div className="brand-text min-w-0">
            <h1 className="text-xl font-bold tracking-wide text-charcoal">
              Ziyafat
            </h1>
            <p className="text-[10px] text-muted tracking-widest whitespace-nowrap">
              RESTAURANT MANAGEMENT
            </p>
          </div>

          
          <button type="button" onClick={onClose}
            className="sidebar-close ml-auto text-charcoal hover:text-primary" aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

       
        <nav className="flex-1 overflow-y-auto space-y-6">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="section-title px-3 mb-3 text-[10px] font-bold tracking-[1.8px] text-muted">{section.title}</p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;


                  return (
                     <NavLink key={item.path} to={item.path} onClick={onClose} title={item.title} className={linkClass}>
                      {({ isActive }) => (
                        <>
                          <Icon size={19} strokeWidth={1.8} className="shrink-0"/>
                          <span className="nav-label flex-1 whitespace-nowrap">
                            {item.title}
                          </span>
                          {item.badge && ( <span className={`nav-label text-[10px] px-2 py-1 rounded-md font-bold ${
                                isActive ? "bg-white/20 text-white" : "bg-primary-light text-primary"}`}>
                              {item.badge}
                            </span>)}
                        </>
                      )}
                    </NavLink>);
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Settings */}
        <div className="pt-4 mt-4 border-t border-border shrink-0">
          <NavLink to="/settings" onClick={onClose}
            title="Settings" className={linkClass}>
            <Settings size={19} className="shrink-0" />
            <span className="nav-label">Settings</span>
          </NavLink>
        </div>

        {/* Profile */}
        <div className="profile mt-4 p-3 rounded-xl bg-background border border-border shrink-0 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold shrink-0">
            {initial}
          </div>

          <div className="profile-details flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal truncate">{user.name}</p>
            <p className="text-[11px] text-muted truncate">{user.role}</p>
          </div>

          <button type="button" onClick={onLogout}
            title="Log out" aria-label="Log out"
            className="logout-text text-muted hover:text-danger transition shrink-0">
            <LogOut size={18} />
          </button>
        </div>
      </aside>
    </>
  );
}
export default Sidebar;

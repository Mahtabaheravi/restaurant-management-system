import {useEffect, useState} from "react";
import {LayoutDashboard, ShoppingCart, ChefHat, Utensils, CalendarDays, Package, Users, UserRound,
  Wallet, Settings, LogOut, X, ChevronDown, ChartNoAxesCombined,
} from "lucide-react";
import {Link, useLocation} from "react-router-dom";

// sidebar
const sections = [
  {
    title: "OVERVIEW",
    items: [{title: "Dashboard", icon: LayoutDashboard,
        children: [
          { title: "Overview", path: "/dashboard" },
          { title: "Analytics", path: "/analytics" },],
        },],
  },
  {
    title: "OPERATIONS",
    items: [{title: "Orders", icon: ShoppingCart,
        children: [
          {title: "POS / New Order", path: "/orders/pos"},
          {title: "Orders List", path: "/orders"},
          {title: "Order Details", path: "/orders/details"},
          {title: "Delivery / Takeaway", path: "/delivery"},],
      },
      {
        title: "Kitchen",
        icon: ChefHat,
        children: [{title: "Kitchen Display", path: "/kitchen"},],
      },
      {
        title: "Menu", icon: Utensils,
        children: [
          {title: "Menu List", path: "/menu"},
          {title: "Categories", path: "/menu/categories"},
          {title: "Recipes", path: "/menu/recipes"},],
      },
      {
        title: "Tables & Reservations", icon: CalendarDays,
        children: [
          {title: "Tables Map", path: "/tables"},
          {title: "Reservations", path: "/reservations"},
          {title: "Reservation Details", path: "/reservations/details",},],
      },],
  },
  {
    title: "MANAGEMENT",
    items: [{
        title: "Inventory", icon: Package,
        children: [
          {title: "Inventory List", path: "/inventory"},
          {title: "Stock Movements", path: "/inventory/movements"},
          {title: "Suppliers", path: "/suppliers"},
          {title: "Purchase Orders", path: "/purchase-orders"},
          {title: "Waste Log", path: "/waste-log" },],
      },
      {
        title: "Staff", icon: Users,
        children: [
          {title: "Staff List", path: "/staff"},
          {title: "Staff Details", path: "/staff/details"},
          {title: "Shifts", path: "/shifts"},
          {title: "Attendance", path: "/attendance"},
          {title: "Payroll", path: "/payroll" },],
      },
      {
        title: "Customers", icon: UserRound,
        children: [
          {title: "Customers List", path: "/customers"},
          {title: "Customer Details", path: "/customers/details"},
          {title: "Loyalty & Coupons", path: "/loyalty"},
          {title: "Reviews", path: "/reviews"},],
      },],
  },
  {
    title: "BUSINESS",
    items: [{ title: "Finance", icon: Wallet,
        children: [
          {title: "Payments", path: "/finance/payments"},
          {title: "Expenses", path: "/finance/expenses"},
          {title: "Daily Cash Closing", path: "/finance/cash-closing",},
          {title: "Invoices", path: "/finance/invoices"},],
      },
      {
        title: "Reports", icon: ChartNoAxesCombined,
        children: [{title: "Sales Reports", path: "/reports"},],
      },],
  },
];


// setting
const settingsItems = [{title: "General", path: "/settings"},
  {title: "Roles & Permissions", path: "/settings/roles"},
  {title: "Branches", path: "/settings/branches"},
  {title: "Notifications", path: "/settings/notifications"},
  {title: "Activity Logs", path: "/settings/activity-logs"},];

//helper
const isPathMatch = (pathname, path) => {
  return pathname === path || pathname.startsWith(`${path}/`);
};

//sidebar component
function Sidebar({onLogout, isOpen = false, onClose, user = {},}) {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const userName = user?.name || "User";
  const userRole = user?.role || "Team Member";
  const initial = userName.charAt(0).toUpperCase();
  //find the most specific matching route
  const allItems = sections.flatMap((section) =>
    section.items.flatMap((item) => item.children.map((child) => ({ ...child, parent: item.title,})))
  );

  const allSettingsPaths = settingsItems.map((item) => item.path);
  const matchingItems = allItems .filter((item) => isPathMatch(location.pathname, item.path))
    .sort((a, b) => b.path.length - a.path.length);
  const activeItem = matchingItems[0] || null;
  const isSettingsActive = allSettingsPaths.some((path) => isPathMatch(location.pathname, path));

  //automatically open the menu
  useEffect(() => {
    if (activeItem){
      setOpenMenu(activeItem.parent);
    } else if(isSettingsActive) {
      setOpenMenu("Settings");
    } else{
      setOpenMenu(null);
    }
  }, [activeItem?.parent, isSettingsActive, location.pathname]);
  const toggleMenu = (menuTitle) => {
    setOpenMenu((previous) => previous === menuTitle ? null : menuTitle)};
  const handleNavigation = () => { onClose?.();};
  const getChildLinkClass = (isActive) => `flex items-center gap-3 rounded-lg px-3 py-2.5
   text-xs font-medium transition-colors duration-200
    ${isActive ? "bg-primary text-white shadow-sm" : "text-gray hover:bg-primary-light hover:text-primary"}`;
  return(
    <>{/*mobile*/}
      {isOpen && (<button type="button" aria-label="close navigation overlay"
          onClick={onClose} className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-[2px] md:hidden"/>)}

      {/*sidebar*/}
      <aside className={` fixed left-0 top-0 z-[1001] flex h-dvh w-[270px] shrink-0 flex-col
          border-r border-border bg-white px-5 py-6 text-charcoal shadow-xl transition-transform duration-300 ease-in-out
          md:sticky md:z-auto md:h-screen md:w-[250px] md:translate-x-0 md:shadow-none ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {/*resturant name*/}
        <div className="mb-8 flex shrink-0 items-center gap-3 px-1">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary shadow-sm">
            <Utensils size={23} className="text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold tracking-wide text-charcoal">Ziyafat</h1>
            <p className="whitespace-nowrap text-[9px] tracking-[1.5px] text-muted"> RESTAURANT MANAGEMENT</p>
          </div>

          {/*mobile close*/}
          <button type="button" onClick={onClose} aria-label="Close sidebar"
            className="ml-auto rounded-lg p-2 text-charcoal transition hover:bg-primary-light hover:text-primary md:hidden">
            <X size={21} />
          </button>
        </div>
        //nav
        <nav className=" min-h-0 flex-1 space-y-7 overflow-y-auto overflow-x-hidden pb-4 pr-1 [scrollbar-width:thin]
          [scrollbar-color:#E5D5CB_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#E5D5CB] [&::-webkit-scrollbar-thumb:hover]:bg-[#FE6B1F]">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.8px] text-muted">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isExpanded = openMenu === item.title;
                  const isActive = item.children.some((child) => isPathMatch(location.pathname, child.path));
                  return (
                    <div key={item.title}>
                      <button type="button" onClick={() => toggleMenu(item.title)}
                        aria-expanded={isExpanded} className={`
                          flex w-full items-center gap-3 rounded-lg px-3 py-3
                          text-left text-[13px] font-medium transition-colors duration-200
                          ${isExpanded || isActive ? "bg-primary-light text-primary" : "text-gray hover:bg-primary-light hover:text-primary"}`}>
                        <Icon size={19} strokeWidth={1.8} className="shrink-0"/>
                        <span className="min-w-0 flex-1 truncate">
                          {item.title}
                        </span>

                        <ChevronDown size={16} className={`
                            shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}/>
                      </button>
                      {/*submenu*/}
                      <div className={`
                          grid transition-all duration-300 ease-in-out
                          ${ isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <div className="min-h-0 overflow-hidden">
                          <div className="ml-5 mt-2 space-y-1 border-l-2 border-primary/15 pl-3">
                            {item.children.map((child) => {
                              const childIsActive = activeItem?.path === child.path;
                              return (
                                <Link key={child.path} to={child.path} onClick={handleNavigation}
                                  aria-current={childIsActive ? "page" : undefined}
                                  className={getChildLinkClass(childIsActive)}>
                                  <span className={` h-1.5 w-1.5 shrink-0 rounded-full
                                      ${ childIsActive ? "bg-white"  : "bg-gray/40"}`}/>

                                  <span className="truncate">
                                    {child.title}
                                  </span>
                                </Link>);
                                })}
                          </div>
                        </div>
                      </div>
                    </div>);
                })}
              </div>
            </div>
          ))}
          {/*setting*/}
          <div>
            <div className="mb-4 border-t border-border" />
            <button type="button" onClick={() => toggleMenu("Settings")}
              aria-expanded={openMenu === "Settings"}
              className={` flex w-full items-center gap-3 rounded-lg px-3 py-3
                text-left text-[13px] font-medium transition-colors duration-200
                ${ openMenu === "Settings" || isSettingsActive ? "bg-primary-light text-primary"
                    : "text-gray hover:bg-primary-light hover:text-primary"}`}>
              <Settings size={19} strokeWidth={1.8} />
              <span className="min-w-0 flex-1">
                Settings
              </span>
              <ChevronDown size={16} className={` shrink-0 transition-transform duration-300
                  ${openMenu === "Settings" ? "rotate-180" : ""}`}/>
            </button>

            {/*setting submenu*/}
            <div className={` grid transition-all duration-300 ease-in-out
                ${openMenu === "Settings" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="min-h-0 overflow-hidden">
                <div className="ml-5 mt-2 space-y-1 border-l-2 border-primary/15 pl-3">
                  {settingsItems.map((item) => (
                    <Link key={item.path} to={item.path}
                      end={item.path === "/settings"} onClick={handleNavigation}
                      aria-current={ location.pathname === item.path ? "page" : undefined}
                      className={getChildLinkClass( location.pathname === item.path)}>
                      <span className="truncate">
                        {item.title}
                      </span>
                    </Link>))}
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/*user pro*/}
        <div className="mt-4 shrink-0 border-t border-border pt-4">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
            {/*avatar*/}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light font-bold text-primary">
              {initial}
            </div>
            {/*user*/}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-charcoal">{userName}</p>
              <p className="truncate text-[11px] text-muted">{userRole}</p>
            </div>

            {/*logout*/}
            <button type="button" onClick={onLogout}
              title="Log out" aria-label="Log out"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-red-50 hover:text-danger">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import LoginIcon from "@mui/icons-material/Login";

const menuData = [
  {
    label: "About Us",
    items: [
      ["Bank Profile", "Chairman Message", "Board of Directors", "Management"],
      ["Head Office", "Regional Office", "Annual Reports", "Awards & Recognition"],
      ["Policies", "Regulator License"],
    ],
  },
  {
    label: "Personal Banking",
    cols: [
      {
        title: "Loans",
        links: ["Housing Loan","Car Loan","Gold Loan","Education Loan","Personal Loan","Doctor Special Loan","MSME & Project Loans","Solar Loan","Loan Rate Chart"],
      },
      {
        title: "Deposits",
        links: ["Current Account","Savings Account","Recurring Deposit","Term Deposit","MIDS","QIDS","Tax Saver Deposits","Deposit Interest Rates"],
      },
      {
        title: "Financial Inclusion",
        links: ["PMJDY","PMJJBY","PMSBY","Atal Pension Yojana"],
      },
      {
        title: "Cards",
        links: ["RuPay Debit Cards","Kisan Credit Card (KCC)"],
      },
    ],
  },
  {
    label: "Digital Services",
    cols: [
      {
        title: "Payments",
        links: ["NEFT","RTGS","IMPS","Direct Benefit Transfer","Service Charges"],
      },
      {
        title: "ATM Self Service",
        links: ["ATM Services"],
      },
      {
        title: "Digital Services",
        links: ["Mobile Banking","Internet Banking","QR Sound Box","MGB VISHWAS","NACH"],
      },
    ],
  },
  {
    label: "Customer Care",
    cols: [
      {
        title: "Customer Corner",
        links: ["Customer Care","IFSC and MICR Code","Your Money Your Right","Branch Timing"],
      },
      {
        title: "Amalgamation",
        links: ["Notification","FAQ for Customers","FAQ for Employees","Toll Free Number"],
      },
    ],
  },
  { label: "Tenders", href: "#" },
  { label: "Locate Us", href: "#" },
  { label: "Contact Us", href: "#" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-[#1a3c6e] rounded-full flex items-center justify-center">
              <AccountBalanceIcon sx={{ color: "white", fontSize: 22 }} />
            </div>
            <div>
              <p className="text-[#1a3c6e] font-bold text-sm leading-tight">Naglok</p>
              <p className="text-[#1a3c6e] font-bold text-sm leading-tight">Association Pune</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            <a href="#" className="px-3 py-2 text-sm font-semibold text-[#1a3c6e] hover:text-[#e8a020] transition-colors">
              Home
            </a>
            {menuData.map((menu, i) =>
              menu.href ? (
                <a key={i} href={menu.href} className="px-3 py-2 text-sm font-semibold text-gray-700 hover:text-[#e8a020] transition-colors">
                  {menu.label}
                </a>
              ) : (
                <div
                  key={i}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(i)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <button className="flex items-center gap-0.5 px-3 py-5 text-sm font-semibold text-gray-700 hover:text-[#e8a020] transition-colors">
                    {menu.label}
                    <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />
                  </button>
                  {activeMenu === i && (
                    <div className="absolute top-full left-0 bg-white shadow-xl border-t-2 border-[#e8a020] min-w-[600px] p-5 z-50 rounded-b-lg">
                      {menu.cols ? (
                        <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${menu.cols.length}, minmax(0,1fr))` }}>
                          {menu.cols.map((col, ci) => (
                            <div key={ci}>
                              <p className="text-[#1a3c6e] font-bold text-xs uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">
                                {col.title}
                              </p>
                              <ul className="space-y-1">
                                {col.links.map((l, li) => (
                                  <li key={li}>
                                    <a href="#" className="text-sm text-gray-600 hover:text-[#e8a020] hover:pl-1 transition-all block">
                                      {l}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {menu.items?.flat().map((item, ii) => (
                            <a key={ii} href="#" className="text-sm text-gray-600 hover:text-[#e8a020] py-1 transition-colors">
                              {item}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button className="text-gray-500 hover:text-[#1a3c6e] p-2 transition-colors">
              <SearchIcon />
            </button>
            {/* Login Dropdown */}
            <div className="relative hidden lg:block">
              <button
                onClick={() => setLoginOpen(!loginOpen)}
                className="flex items-center gap-1.5 bg-[#1a3c6e] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#e8a020] transition-colors"
              >
                <LoginIcon sx={{ fontSize: 18 }} />
                Login
              </button>
              {loginOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white shadow-xl rounded-xl border border-gray-100 w-64 p-4 z-50">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Internet Banking</p>
                  <div className="space-y-3">
                    <div className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <PersonIcon sx={{ color: "#1a3c6e", fontSize: 20 }} />
                        <span className="font-semibold text-[#1a3c6e] text-sm">Retail User</span>
                      </div>
                      <a href="https://mgbconnect.in/MGB/login" target="_blank" rel="noreferrer" className="block w-full text-center bg-[#1a3c6e] text-white py-1.5 rounded-lg text-sm hover:bg-[#e8a020] transition-colors">
                        Login
                      </a>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <BusinessIcon sx={{ color: "#1a3c6e", fontSize: 20 }} />
                        <span className="font-semibold text-[#1a3c6e] text-sm">Corporate User</span>
                      </div>
                      <a href="https://mgbconnect.in/MGB/corpLogin" target="_blank" rel="noreferrer" className="block w-full text-center bg-[#1a3c6e] text-white py-1.5 rounded-lg text-sm hover:bg-[#e8a020] transition-colors">
                        Login
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 text-[#1a3c6e]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            <a href="#" className="block py-2 px-3 text-[#1a3c6e] font-semibold rounded hover:bg-gray-50">Home</a>
            {menuData.map((menu, i) => (
              <div key={i}>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === i ? null : i)}
                  className="w-full flex justify-between items-center py-2 px-3 text-gray-700 font-semibold rounded hover:bg-gray-50"
                >
                  {menu.label}
                  {!menu.href && <KeyboardArrowDownIcon sx={{ fontSize: 18, transform: mobileExpanded === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />}
                </button>
                {mobileExpanded === i && menu.cols && (
                  <div className="pl-4 pb-2 space-y-3">
                    {menu.cols.map((col, ci) => (
                      <div key={ci}>
                        <p className="text-xs font-bold text-[#e8a020] uppercase tracking-wider py-1">{col.title}</p>
                        {col.links.map((l, li) => (
                          <a key={li} href="#" className="block py-1 text-sm text-gray-600 hover:text-[#1a3c6e]">{l}</a>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

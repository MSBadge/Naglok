import SavingsIcon from "@mui/icons-material/Savings";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import SecurityIcon from "@mui/icons-material/Security";
import DiamondIcon from "@mui/icons-material/Diamond";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import LockIcon from "@mui/icons-material/Lock";

const services = [
  { icon: <SavingsIcon sx={{ fontSize: 32 }} />, label: "Savings Accounts", href: "#" },
  { icon: <DirectionsCarIcon sx={{ fontSize: 32 }} />, label: "Vehicle Loan", href: "#" },
  { icon: <SecurityIcon sx={{ fontSize: 32 }} />, label: "Insurance", href: "#" },
  { icon: <DiamondIcon sx={{ fontSize: 32 }} />, label: "Gold Loan", href: "#" },
  { icon: <AutorenewIcon sx={{ fontSize: 32 }} />, label: "Recurring Deposits", href: "#" },
  { icon: <LockIcon sx={{ fontSize: 32 }} />, label: "Locker Service", href: "#" },
];

export default function ServicesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[#e8a020] font-bold text-sm uppercase tracking-widest mb-2">What We Provide</p>
          <h2 className="text-3xl font-extrabold text-[#1a3c6e]">Our Services</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {services.map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-gray-100 hover:border-[#1a3c6e] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#e8f0fa] flex items-center justify-center text-[#1a3c6e] group-hover:bg-[#1a3c6e] group-hover:text-white transition-all duration-300">
                {s.icon}
              </div>
              <span className="text-sm font-semibold text-gray-700 group-hover:text-[#1a3c6e] transition-colors leading-tight">
                {s.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

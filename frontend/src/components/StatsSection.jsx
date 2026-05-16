import { useState, useEffect, useRef } from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import AtmIcon from "@mui/icons-material/Atm";
import PeopleIcon from "@mui/icons-material/People";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const stats = [
  { icon: <AccountBalanceIcon sx={{ fontSize: 32 }} />, value: 480, suffix: "+", label: "Our Branches", color: "#1a3c6e" },
  { icon: <LocalAtmIcon sx={{ fontSize: 32 }} />, value: 15, suffix: "+", label: "Mobile ATMs", color: "#0d5c3a" },
  { icon: <AtmIcon sx={{ fontSize: 32 }} />, value: 350, suffix: "+", label: "Total ATMs", color: "#7a4f00" },
  { icon: <PeopleIcon sx={{ fontSize: 32 }} />, value: 35, suffix: "L+", label: "Happy Customers", color: "#7a2020" },
];

function CountUp({ target, suffix, active }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 24);
    return () => clearInterval(timer);
  }, [active, target]);
  return <span>{count}{suffix}</span>;
}

export default function StatsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-3" style={{ backgroundImage: 'radial-gradient(#1a3c6e 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="relative max-w-7xl mx-auto px-4">
        {/* Map/Locate banner */}
        <div className="bg-gradient-to-br from-[#1a3c6e] to-[#0d2544] rounded-3xl p-10 mb-14 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full opacity-10 bg-[#e8a020]" />
          <div className="text-white relative">
            <p className="text-[#e8a020] font-bold text-sm uppercase tracking-widest mb-2">Banking Made Easy</p>
            <h2 className="text-3xl font-extrabold mb-3">Locate Your Nearest Branch!</h2>
            <p className="text-white/70 max-w-lg">
              With our easy-to-use branch locator, finding a nearby branch has never been simpler. We are present across rural Maharashtra.
            </p>
          </div>
          <a href="#"
            className="flex items-center gap-2 bg-[#e8a020] text-[#1a1a1a] font-bold px-7 py-3.5 rounded-xl hover:opacity-90 transition-all flex-shrink-0 shadow-lg"
          >
            <LocationOnIcon />
            Locate Us
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: s.color + "18", color: s.color }}>
                {s.icon}
              </div>
              <p className="text-3xl font-extrabold mb-1" style={{ color: s.color }}>
                <CountUp target={s.value} suffix={s.suffix} active={visible} />
              </p>
              <p className="text-sm font-semibold text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

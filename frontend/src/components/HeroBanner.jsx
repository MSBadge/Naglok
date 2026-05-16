import { useState, useEffect } from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";


const slides = [
  {
    title: "Naglok Association Pune",
    subtitle: "For Rural Maharashtra",
    desc: "Naglok brings modern world solutions to every corner of rural Maharashtra. Trusted by millions.",
    bg: "from-[#1a3c6e] to-[#0d2544]",
    accent: "#e8a020",
    badge: "Sponsored by Bank of Maharashtra",
  },
  {
    title: "Naglok Matrimony ",
    subtitle: "Your Trusted Digital Wallet",
    desc: "Experience seamless digital payments with MGB VISHWAS. Safe, secure, and instant transactions at your fingertips.",
    bg: "from-[#0d5c3a] to-[#073d27]",
    accent: "#f4c430",
    badge: "New Digital Service",
  },
  {
    title: "Naglok Banking Services",
    subtitle: "Build Your Dream Home",
    desc: "Get attractive home loan rates for purchase, construction, or renovation of your house or flat. Apply today!",
    bg: "from-[#7a2020] to-[#4d1010]",
    accent: "#f4c430",
    badge: "Attractive Interest Rates",
  },
  {
    title: "Naglok Career Guidance",
    subtitle: "Build your future",
    desc: "Provided future learning guidance and courses",
    bg: "from-[#7a2020] to-[#4d1910]",
    accent: "#f4c430",
    badge: " Vision of Babasaheb",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const s = slides[current];

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${s.bg} transition-all duration-700`} style={{ minHeight: 420 }}>
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10" style={{ background: s.accent }} />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-10" style={{ background: s.accent }} />
      <div className="absolute top-10 right-1/3 w-40 h-40 rounded-full opacity-5" style={{ background: s.accent }} />

      <div className="relative max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Text */}
        <div className="text-white max-w-xl">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5" style={{ background: s.accent, color: "#1a1a1a" }}>
            {s.badge}
          </span>
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-2">
            {s.title}
          </h1>
          <h2 className="text-xl font-semibold mb-4 opacity-90" style={{ color: s.accent }}>
            {s.subtitle}
          </h2>
          <p className="text-base opacity-80 leading-relaxed mb-8">{s.desc}</p>
          <div className="flex gap-3 flex-wrap">
            <button className="px-6 py-3 rounded-xl font-bold text-sm text-[#1a1a1a] hover:opacity-90 transition-all shadow-lg" style={{ background: s.accent }}>
              Explore Now
            </button>
            <button className="px-6 py-3 rounded-xl font-bold text-sm border-2 border-white text-white hover:bg-white hover:text-[#1a3c6e] transition-all">
              Learn More
            </button>
          </div>
        </div>

        {/* Photos */}
        <div>
              <div>
                <img src="p1" alt="" />
              </div>
        </div>
      </div>

      {/* Arrows */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all">
        <ArrowBackIosNewIcon sx={{ fontSize: 18 }} />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all">
        <ArrowForwardIosIcon sx={{ fontSize: 18 }} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className="w-2 h-2 rounded-full transition-all"
            style={{ background: i === current ? s.accent : 'rgba(255,255,255,0.4)', width: i === current ? 24 : 8 }}
          />
        ))}
      </div>
    </div>
  );
}

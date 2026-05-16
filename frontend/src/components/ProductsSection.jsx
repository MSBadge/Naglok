import HomeIcon from "@mui/icons-material/Home";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import DiamondIcon from "@mui/icons-material/Diamond";
import PersonIcon from "@mui/icons-material/Person";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ShowChartIcon from "@mui/icons-material/ShowChart";

const products = [
  {
    icon: <HomeIcon sx={{ fontSize: 36 }} />,
    title: "Home Loan",
    desc: "To fulfil your dream of a new home, MGB provides Home Loans at very attractive rates for Purchase, Construction, or Renovation.",
    roi: "7.50%",
    color: "#1a3c6e",
    bg: "#e8f0fa",
    href: "#",
  },
  {
    icon: <DirectionsCarIcon sx={{ fontSize: 36 }} />,
    title: "Vehicle Loan",
    desc: "Secure your dream Car with MGB Bank's Four-Wheeler Loan, offering financing up to ₹1 crore at competitive rates.",
    roi: "8.00%",
    color: "#0d5c3a",
    bg: "#e6f4ee",
    href: "#",
  },
  {
    icon: <DiamondIcon sx={{ fontSize: 36 }} />,
    title: "Gold Loan",
    desc: "Apply online for an instant gold loan with just one KYC document. Quick processing, minimal documentation.",
    roi: "8.75%",
    color: "#7a4f00",
    bg: "#fff8e6",
    href: "#",
  },
  {
    icon: <PersonIcon sx={{ fontSize: 36 }} />,
    title: "Personal Loan",
    desc: "MGB provides personal loans (Kamdhenu scheme) at very attractive rates to meet all your personal financial needs.",
    roi: "10.75%",
    color: "#7a2020",
    bg: "#faeaea",
    href: "#",
  },
];

export default function ProductsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#e8a020] font-bold text-sm uppercase tracking-widest mb-2">What We Offer</p>
          <h2 className="text-3xl font-extrabold text-[#1a3c6e] mb-3">Explore Our Products</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Maharashtra Gramin Bank, a well-established regional rural bank, operates under the sponsorship of the Bank of Maharashtra.
          </p>
        </div>

        {/* Rate link */}
        <div className="flex justify-end mb-6">
          <a href="#" className="flex items-center gap-1.5 text-sm font-semibold text-[#1a3c6e] border border-[#1a3c6e]/30 px-4 py-2 rounded-lg hover:bg-[#1a3c6e] hover:text-white transition-all">
            <ShowChartIcon sx={{ fontSize: 18 }} />
            Interest Rates
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              {/* Top color band */}
              <div className="h-1.5" style={{ background: p.color }} />
              <div className="p-6">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5" style={{ background: p.bg, color: p.color }}>
                  {p.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1a3c6e] mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{p.desc}</p>
                {/* ROI badge */}
                <div className="flex items-center justify-between">
                  <div className="rounded-xl px-3 py-1.5" style={{ background: p.bg }}>
                    <span className="text-xs font-semibold opacity-60" style={{ color: p.color }}>ROI </span>
                    <span className="text-lg font-extrabold" style={{ color: p.color }}>{p.roi}</span>
                  </div>
                  <a href={p.href} className="flex items-center gap-1 text-sm font-bold transition-colors group-hover:text-[#e8a020]" style={{ color: p.color }}>
                    More <ArrowForwardIcon sx={{ fontSize: 16 }} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

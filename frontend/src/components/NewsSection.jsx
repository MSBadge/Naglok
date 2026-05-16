import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const news = [
  {
    title: "Adoption of Balance Sheet FY 2020-21",
    desc: "Statutory Auditor CA Rupali A Bothara, Chairman Shri M A Kabra, CGM Shri S S Wagh, GM P A Daharwal are seen along with other executives.",
    date: "Mar 15, 2021",
    category: "Annual Report",
  },
  {
    title: "Inauguration Ceremony of New Head Office Building",
    desc: "Chairman of Maharashtra Gramin Bank addressing during Inauguration Ceremony of New Head Office Building of MGB.",
    date: "Jan 10, 2021",
    category: "Event",
  },
  {
    title: "Inauguration of Nashik Regional Office",
    desc: "Inauguration by Mrs Leena Bansod CEO ZP Nashik, Mr S S Wagh CGM of MGB, Mr N S Deshpande Zonal Manager of Bank of Maharashtra.",
    date: "Feb 5, 2021",
    category: "Branch",
  },
  {
    title: "Financial Literacy Camp at Singnapur",
    desc: "BM of Singnapur Branch Mr. Upendra Deshpande addressing during Financial Literacy Camp arranged at Singnapur in Parbhani Region.",
    date: "Dec 20, 2020",
    category: "Outreach",
  },
  {
    title: "MGB Cricket Tournament",
    desc: "Chairman of Maharashtra Gramin Bank with Winner teams Latur & Nanded of MGB Cricket Tournament, event arranged by RO Aurangabad.",
    date: "Nov 12, 2020",
    category: "Sports",
  },
  {
    title: "Mobile ATM Initiative",
    desc: "Cash Transaction through ATM Van at village Pimpaldari in Parbhani Region, taking banking to the last mile.",
    date: "Oct 5, 2020",
    category: "Digital",
  },
];

const categoryColors = {
  "Annual Report": { bg: "#e8f0fa", text: "#1a3c6e" },
  "Event": { bg: "#fff8ec", text: "#7a4f00" },
  "Branch": { bg: "#e6f4ee", text: "#0d5c3a" },
  "Outreach": { bg: "#faeaea", text: "#7a2020" },
  "Sports": { bg: "#f0e8fa", text: "#4a0d7a" },
  "Digital": { bg: "#e8f4fa", text: "#0d4a5c" },
};

const catColors = (cat) => categoryColors[cat] || { bg: "#f0f0f0", text: "#333" };

export default function NewsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-[#e8a020] font-bold text-sm uppercase tracking-widest mb-2">Stay Informed</p>
            <h2 className="text-3xl font-extrabold text-[#1a3c6e]">News and Events</h2>
          </div>
          <a href="#" className="flex items-center gap-2 text-sm font-bold text-[#1a3c6e] border border-[#1a3c6e]/30 px-4 py-2 rounded-lg hover:bg-[#1a3c6e] hover:text-white transition-all">
            View All <ArrowForwardIcon sx={{ fontSize: 16 }} />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((n, i) => {
            const c = catColors(n.category);
            return (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group flex flex-col">
                {/* Color bar */}
                <div className="h-1.5 bg-[#1a3c6e] group-hover:bg-[#e8a020] transition-colors" />
                {/* Image placeholder */}
                <div className="h-40 flex items-center justify-center" style={{ background: c.bg }}>
                  <span className="text-4xl font-extrabold opacity-10" style={{ color: c.text }}>MGB</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: c.bg, color: c.text }}>
                      {n.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <CalendarTodayIcon sx={{ fontSize: 12 }} />
                      {n.date}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#1a3c6e] text-sm leading-snug mb-2 group-hover:text-[#e8a020] transition-colors">
                    {n.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-1">{n.desc}</p>
                  <a href="#" className="inline-flex items-center gap-1 text-xs font-bold text-[#1a3c6e] hover:text-[#e8a020] transition-colors mt-auto">
                    Read More <ArrowForwardIcon sx={{ fontSize: 14 }} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

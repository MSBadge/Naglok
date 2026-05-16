import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

export default function ChairmanMessage() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[#e8a020] font-bold text-sm uppercase tracking-widest mb-2">Leadership</p>
          <h2 className="text-3xl font-extrabold text-[#1a3c6e]">Chairman's Message</h2>
        </div>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left visual */}
            <div className="bg-gradient-to-br from-[#1a3c6e] to-[#0d2544] p-10 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 bg-white -translate-y-1/2 translate-x-1/2" />
              <div className="w-32 h-32 rounded-full bg-white/20 border-4 border-[#e8a020] flex items-center justify-center mb-5">
                <AccountCircleIcon sx={{ fontSize: 72, color: "white" }} />
              </div>
              <h3 className="text-white font-bold text-lg text-center">Shri. Gharad M B</h3>
              <p className="text-[#e8a020] text-sm font-medium mt-1 text-center">Chairman</p>
              <p className="text-white/60 text-xs text-center mt-1">Maharashtra Gramin Bank</p>
              <p className="text-white/50 text-xs text-center">Head Office: Chh. Sambhajinagar</p>
            </div>

            {/* Right message */}
            <div className="p-10 flex flex-col justify-center">
              <FormatQuoteIcon sx={{ fontSize: 48, color: "#e8a020", opacity: 0.5 }} />
              <p className="text-gray-600 leading-relaxed text-base mt-2 mb-6">
                At Maharashtra Gramin Bank, we take great pride in serving the rural communities and providing financial services that cater to the needs of our customers. Our commitment to rural banking excellence drives us to innovate and serve better every day.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                We strive to empower every farmer, entrepreneur, and family in rural Maharashtra with the financial tools they deserve. Together, we are building a stronger, more prosperous rural economy.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-[#1a3c6e] font-bold text-sm hover:text-[#e8a020] transition-colors group">
                Read Full Message
                <ArrowForwardIcon sx={{ fontSize: 18 }} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SavingsIcon from "@mui/icons-material/Savings";
import CalculateIcon from "@mui/icons-material/Calculate";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import CampaignIcon from "@mui/icons-material/Campaign";

const links = [
  { icon: <TrendingUpIcon sx={{ fontSize: 28 }} />, label: "Loan Interest Rates", href: "#" },
  { icon: <SavingsIcon sx={{ fontSize: 28 }} />, label: "Deposit Interest Rates", href: "#" },
  { icon: <CalculateIcon sx={{ fontSize: 28 }} />, label: "EMI Calculator", href: "#" },
  { icon: <SupportAgentIcon sx={{ fontSize: 28 }} />, label: "Complaints", href: "#" },
];

export default function QuickLinks() {
  return (
    <div className="bg-white border-b border-gray-100 shadow-sm">
      {/* Ticker */}
      <div className="bg-[#fff8ec] border-b border-[#e8a020]/30 py-2 px-4 flex items-center gap-3 overflow-hidden">
        <span className="flex items-center gap-1.5 text-[#e8a020] font-bold text-sm flex-shrink-0">
          <CampaignIcon sx={{ fontSize: 18 }} />
          Updates:
        </span>
        <div className="overflow-hidden flex-1">
          <p className="text-sm text-gray-700 animate-marquee whitespace-nowrap">
            For any loan enquiry, give missed call on our toll free number: <strong>18002331765</strong> &nbsp;&nbsp;|&nbsp;&nbsp; 
            Maharashtra Gramin Bank – Rural Banking & Financial Services in Maharashtra &nbsp;&nbsp;|&nbsp;&nbsp;
            Now apply for Gold Loan online with just one KYC document!
          </p>
        </div>
      </div>

      {/* Quick link buttons */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {links.map((l, i) => (
            <a
              key={i}
              href={l.href}
              className="flex items-center gap-3 px-4 py-3 border border-[#1a3c6e]/20 rounded-xl hover:border-[#e8a020] hover:bg-[#fff8ec] transition-all group"
            >
              <span className="text-[#1a3c6e] group-hover:text-[#e8a020] transition-colors">
                {l.icon}
              </span>
              <span className="text-sm font-semibold text-gray-700 group-hover:text-[#1a3c6e] transition-colors leading-tight">
                {l.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

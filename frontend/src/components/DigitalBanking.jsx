import PaymentIcon from "@mui/icons-material/Payment";
import WifiIcon from "@mui/icons-material/Wifi";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import QrCodeIcon from "@mui/icons-material/QrCode";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const digitalServices = [
  { icon: <PaymentIcon sx={{ fontSize: 36 }} />, label: "UPI Services", desc: "Fast & secure UPI payments", href: "#" },
  { icon: <WifiIcon sx={{ fontSize: 36 }} />, label: "Internet Banking", desc: "Manage accounts online 24/7", href: "#" },
  { icon: <LocalAtmIcon sx={{ fontSize: 36 }} />, label: "ATM Services", desc: "Wide ATM network across Maharashtra", href: "#" },
  { icon: <CreditCardIcon sx={{ fontSize: 36 }} />, label: "Kisan Credit Card", desc: "Agriculture credit for farmers", href: "#" },
  { icon: <QrCodeIcon sx={{ fontSize: 36 }} />, label: "QR Sound Box", desc: "Audio payment confirmation", href: "#" },
];

export default function DigitalBanking() {
  return (
    <section className="py-16 bg-[#1a3c6e] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 bg-white -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 bg-white translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[#e8a020] font-bold text-sm uppercase tracking-widest mb-2">Go Digital</p>
          <h2 className="text-3xl font-extrabold text-white">Digital Banking Services</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {digitalServices.map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="bg-white/10 border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:bg-white hover:text-[#1a3c6e] transition-all duration-300 group"
            >
              <div className="text-[#e8a020] group-hover:text-[#1a3c6e] transition-colors">
                {s.icon}
              </div>
              <div>
                <p className="font-bold text-white group-hover:text-[#1a3c6e] text-sm transition-colors">{s.label}</p>
                <p className="text-white/60 group-hover:text-gray-500 text-xs mt-1 transition-colors">{s.desc}</p>
              </div>
              <ArrowForwardIcon sx={{ fontSize: 16 }} className="text-[#e8a020] group-hover:text-[#1a3c6e] opacity-0 group-hover:opacity-100 transition-all" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

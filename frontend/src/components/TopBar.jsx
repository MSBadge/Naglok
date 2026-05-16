import PhoneIcon from "@mui/icons-material/Phone";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function TopBar() {
  return (
    <div className="bg-[#1a3c6e] text-white text-sm py-1.5">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-5 flex-wrap">
          <span className="flex items-center gap-1.5 text-yellow-300 font-semibold">
            <HeadsetMicIcon sx={{ fontSize: 16 }} />
            National Cyber Crime Helpline:{" "}
            <a href="tel:1930" className="text-white hover:text-yellow-300">
              1930
            </a>
          </span>
          <span className="flex items-center gap-1.5">
            <PhoneIcon sx={{ fontSize: 16 }} />
            <a href="tel:+910240-2590050" className="hover:text-yellow-300">
              +91 0240-2590050
            </a>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="flex items-center gap-1 hover:text-yellow-300 transition-colors"
          >
            <LocationOnIcon sx={{ fontSize: 16 }} />
            Locate Us
          </a>
          <div className="flex items-center gap-1 text-xs">
            <button className="px-2 py-0.5 border border-white/40 hover:bg-white hover:text-[#1a3c6e] rounded transition-all">
              A-
            </button>
            <button className="px-2 py-0.5 border border-white/40 hover:bg-white hover:text-[#1a3c6e] rounded transition-all">
              A
            </button>
            <button className="px-2 py-0.5 border border-white/40 hover:bg-white hover:text-[#1a3c6e] rounded transition-all">
              A+
            </button>
          </div>
          <a href="#" className="hover:text-yellow-300 font-medium transition-colors">
            मराठी
          </a>
        </div>
      </div>
    </div>
  );
}

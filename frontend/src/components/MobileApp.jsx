import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import EmailIcon from "@mui/icons-material/Email";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import GoogleIcon from "@mui/icons-material/Google";
import AppleIcon from "@mui/icons-material/Apple";

const features = [
  "Secure account access anytime, anywhere",
  "Instant fund transfers via NEFT/RTGS/IMPS",
  "Bill payments and recharges",
  "View mini-statements and balance",
  "Fixed Deposit and RD management",
];

export default function MobileApp() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mobile Banking */}
          <div className="lg:col-span-2 bg-gradient-to-br from-[#1a3c6e] to-[#0d2544] rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full opacity-10 bg-[#e8a020]" />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#e8a020] flex items-center justify-center">
                    <PhoneAndroidIcon sx={{ fontSize: 28, color: "#1a1a1a" }} />
                  </div>
                  <h3 className="text-xl font-bold">MGB Mobile Banking</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  MGB Mobile Banking offers secure, easy access to bank accounts and services anytime, anywhere.
                </p>
                <ul className="space-y-2 mb-8">
                  {features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/80">
                      <CheckCircleIcon sx={{ fontSize: 16, color: "#e8a020", marginTop: "2px", flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-3 flex-wrap">
                  <a href="https://play.google.com/store/apps/details?id=com.mbanking.mgb.mgb" target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 bg-white text-[#1a3c6e] px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-[#e8a020] transition-colors">
                    <GoogleIcon sx={{ fontSize: 18 }} />
                    Google Play
                  </a>
                  <a href="https://apps.apple.com/in/app/mgb-mobile-banking-app/id6465173636" target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 bg-white text-[#1a3c6e] px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-[#e8a020] transition-colors">
                    <AppleIcon sx={{ fontSize: 18 }} />
                    App Store
                  </a>
                </div>
              </div>
              {/* Phone illustration */}
              <div className="hidden md:flex justify-center">
                <div className="w-40 h-72 bg-white/10 border-2 border-white/30 rounded-3xl flex flex-col p-3 gap-2 relative">
                  <div className="w-16 h-1.5 bg-white/30 rounded-full mx-auto mb-1" />
                  <div className="flex-1 bg-[#1a3c6e] rounded-2xl border border-white/20 flex flex-col items-center justify-center gap-2 p-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#e8a020] flex items-center justify-center">
                      <PhoneAndroidIcon sx={{ fontSize: 22, color: "#1a1a1a" }} />
                    </div>
                    <p className="text-white text-xs font-bold text-center">MGB Mobile</p>
                    <div className="w-full space-y-1.5 mt-2">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-1.5 bg-white/20 rounded-full" style={{ width: `${[80,65,75,55][i]}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="h-6 flex items-center justify-center gap-4 px-2">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-1 h-1 rounded-full bg-white/40" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SMS & Email Alerts */}
          <div className="flex flex-col gap-5">
            <div className="flex-1 bg-[#fff8ec] border border-[#e8a020]/30 rounded-3xl p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#e8a020] flex items-center justify-center">
                <NotificationsActiveIcon sx={{ fontSize: 26, color: "#1a1a1a" }} />
              </div>
              <h4 className="font-bold text-[#1a3c6e] text-lg">MGB SMS Alert</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                MGB provides SMS alerts to keep you updated on all your account activities instantly and securely.
              </p>
              <a href="#" className="mt-auto inline-block text-sm font-bold text-[#e8a020] hover:underline">Know More →</a>
            </div>
            <div className="flex-1 bg-[#e8f0fa] border border-[#1a3c6e]/20 rounded-3xl p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1a3c6e] flex items-center justify-center">
                <EmailIcon sx={{ fontSize: 26, color: "white" }} />
              </div>
              <h4 className="font-bold text-[#1a3c6e] text-lg">MGB Email Alert</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Get email alerts to stay informed about your account activity. Never miss an important transaction.
              </p>
              <a href="#" className="mt-auto inline-block text-sm font-bold text-[#1a3c6e] hover:underline">Know More →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

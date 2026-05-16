import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import GoogleIcon from "@mui/icons-material/Google";
import AppleIcon from "@mui/icons-material/Apple";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";

const footerLinks = {
  "Customer Relationship": [
    "Right to Information Act","Project By MGB","Balance Sheets","Formats",
    "Bank Holidays","Banking Ombudsman","Unclaimed Deposits","Terms & Conditions","Careers",
  ],
  "Useful Links": [
    "Govt. of Maharashtra","Govt of India","RBI","NABARD",
    "Bank of Maharashtra","CVC","Indian Banks Association","Pension Matters",
  ],
  "Rates and Charges": ["Deposit Interest Rates","Loan Interest Rates"],
  "Media Center": ["News & Updates","Gallery","Financial Results"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="bg-[#0d1f3c] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#e8a020] flex items-center justify-center">
                <AccountBalanceIcon sx={{ color: "#1a1a1a", fontSize: 28 }} />
              </div>
              <div>
                <p className="font-bold text-base leading-tight">Maharashtra</p>
                <p className="font-bold text-base leading-tight">Gramin Bank</p>
              </div>
            </div>
            <p className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-3">Head Office Address</p>
            <div className="flex items-start gap-2 text-sm text-white/70 mb-4">
              <LocationOnIcon sx={{ fontSize: 16, color: "#e8a020", marginTop: "2px", flexShrink: 0 }} />
              <p>Plot No: 42, Gut No: 33, Golwadi Village,<br />Tal-Dist-Chhatrapati Sambhajinagar,<br />Near Disha Sanskriti Society. PIN: 431010</p>
            </div>
            <div className="space-y-2 mb-6">
              <a href="tel:+910240-2590050" className="flex items-center gap-2 text-sm text-white/70 hover:text-[#e8a020] transition-colors">
                <PhoneIcon sx={{ fontSize: 15, color: "#e8a020" }} />+91 0240-2590050
              </a>
              <a href="mailto:crm@mahagramin.in" className="flex items-center gap-2 text-sm text-white/70 hover:text-[#e8a020] transition-colors">
                <EmailIcon sx={{ fontSize: 15, color: "#e8a020" }} />crm@mahagramin.in
              </a>
            </div>
            {/* Social */}
            <p className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-3">Stay Connected</p>
            <div className="flex gap-2">
              {[FacebookIcon, TwitterIcon, YouTubeIcon, InstagramIcon].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#e8a020] hover:border-[#e8a020] transition-all group">
                  <Icon sx={{ fontSize: 18, color: "white" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-white font-bold text-sm mb-4 border-b border-white/10 pb-2">{section}</p>
              <ul className="space-y-2">
                {links.map((l, i) => (
                  <li key={i}>
                    <a href="#" className="text-white/60 text-sm hover:text-[#e8a020] transition-colors leading-tight block">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Subscribe col */}
          <div className="lg:col-span-1">
            <p className="text-white font-bold text-sm mb-4 border-b border-white/10 pb-2">Stay Updated</p>
            <p className="text-white/60 text-xs mb-4 leading-relaxed">
              Subscribe for the latest updates from Maharashtra Gramin Bank.
            </p>
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-white/10 border border-white/20 text-white text-sm px-3 py-2.5 rounded-l-lg placeholder-white/40 focus:outline-none focus:border-[#e8a020]"
              />
              <button className="bg-[#e8a020] text-[#1a1a1a] px-3 py-2.5 rounded-r-lg hover:opacity-90 transition-opacity">
                <SendIcon sx={{ fontSize: 18 }} />
              </button>
            </div>
            <p className="text-white font-bold text-sm mt-6 mb-3">Get our App</p>
            <div className="space-y-2">
              <a href="https://play.google.com/store/apps/details?id=com.mbanking.mgb.mgb" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 bg-white/10 border border-white/10 hover:border-[#e8a020] px-3 py-2 rounded-lg text-sm transition-all group">
                <GoogleIcon sx={{ fontSize: 18, color: "#e8a020" }} />
                <div>
                  <p className="text-white/50 text-xs leading-none">Get it on</p>
                  <p className="text-white font-semibold text-xs">Google Play</p>
                </div>
              </a>
              <a href="https://apps.apple.com/in/app/mgb-mobile-banking-app/id6465173636" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 bg-white/10 border border-white/10 hover:border-[#e8a020] px-3 py-2 rounded-lg text-sm transition-all group">
                <AppleIcon sx={{ fontSize: 18, color: "#e8a020" }} />
                <div>
                  <p className="text-white/50 text-xs leading-none">Download on</p>
                  <p className="text-white font-semibold text-xs">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-10 p-4 rounded-xl border border-[#e8a020]/30 bg-[#e8a020]/5">
          <p className="text-[#e8a020] text-xs font-bold uppercase tracking-wider mb-1">Important Notice!</p>
          <p className="text-white/60 text-xs leading-relaxed">
            Maharashtra Gramin Bank never asks for Bank account details for any purpose through phone call/email/SMS.
            Bank appeals to all customers not to respond to such communications and not to share their account details with anyone.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs">© 2026 Maharashtra Gramin Bank Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {["Disclaimer","Privacy Policy","Cookies Policy","Sitemap"].map((l, i) => (
              <a key={i} href="#" className="text-white/50 text-xs hover:text-[#e8a020] transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

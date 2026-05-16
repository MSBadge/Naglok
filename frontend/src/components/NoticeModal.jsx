import CloseIcon from "@mui/icons-material/Close";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export default function NoticeModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-[#1a3c6e] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WarningAmberIcon sx={{ color: "#e8a020", fontSize: 22 }} />
            <h3 className="text-white font-bold">Important Notice!</h3>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <CloseIcon sx={{ fontSize: 20 }} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            Dear Customer,
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            Reserve Bank of India's <strong>'Continuous Clearing System'</strong> is being implemented from 04 October 2025.
            Henceforth, cheques will be cleared on the same day. Please ensure that you have sufficient balance
            in your account to allow the cheque to pass.
          </p>

          <div className="border-t border-gray-100 pt-4">
            <p className="text-[#e8a020] text-sm font-bold mb-2">महत्वाची सूचना!</p>
            <p className="text-gray-500 text-sm leading-relaxed">
              दि. ०४ ऑक्टोबर २०२५ पासुन रिजर्व बँकेची 'निरंतर समाशोधन प्रणाली' कर्यान्वीत होत आहे.
              यापुढे चेकचे क्लिअरींग हे ज्या त्या दिवशीच होणार आहे. कृपया, खात्यात पुरेशी शिल्लक ठेवण्याची खबरदारी घ्यावी.
            </p>
          </div>
        </div>

        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full bg-[#1a3c6e] text-white py-2.5 rounded-xl font-bold hover:bg-[#e8a020] hover:text-[#1a1a1a] transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

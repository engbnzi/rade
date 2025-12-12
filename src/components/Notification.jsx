import { useEffect } from "react";

/**
 * Notification Component
 * ----------------------
 * props:
 *  - message: نص الإشعار
 *  - duration: مدة ظهور الإشعار (افتراضي 3000ms)
 *  - onClose: يتم استدعاؤه عند انتهاء الوقت أو عند الضغط على الإغلاق
 */

export default function Notification({ message, duration = 3000, onClose }) {
  useEffect(() => {
    if (!duration) return;

    const timer = setTimeout(() => {
      onClose && onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed top-6 right-6 z-50">
      <div
        className="
          bg-cyan-700
          text-white
          px-4 py-3
          rounded-lg
          shadow-xl
          flex items-center justify-between
          gap-4
          animate-[fadeIn_0.3s_ease-out]
        "
      >
        <span className="font-medium">{message}</span>

        <button
          onClick={onClose}
          className="
            text-white/80 hover:text-white
            transition
            text-lg font-bold
            leading-none
          "
        >
          ×
        </button>
      </div>
    </div>
  );
}

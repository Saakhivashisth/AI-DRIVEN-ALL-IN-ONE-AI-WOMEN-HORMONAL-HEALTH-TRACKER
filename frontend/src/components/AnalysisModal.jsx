import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiCheckCircle,
  FiAlertTriangle,
  FiActivity,
  FiMonitor,
  FiCoffee,
  FiSun,
  FiMoon,
  FiClock,
  FiHeart,
} from "react-icons/fi";
import { BsStars, BsRobot } from "react-icons/bs";

// Helper to determine icon based on string content
const getDynamicIcon = (title, type) => {
  const lower = title.toLowerCase();
  if (type === "good") {
    if (lower.includes("sun") || lower.includes("morning"))
      return <FiSun className="text-emerald-500" />;
    if (lower.includes("movement") || lower.includes("step"))
      return <FiActivity className="text-emerald-500" />;
    if (lower.includes("protein") || lower.includes("eat"))
      return <FiHeart className="text-emerald-500" />;
    return <FiCheckCircle className="text-emerald-500" />;
  }
  if (type === "improve") {
    if (lower.includes("screen") || lower.includes("light"))
      return <FiMonitor className="text-red-500" />;
    if (lower.includes("caffeine") || lower.includes("coffee"))
      return <FiCoffee className="text-amber-500" />;
    if (lower.includes("sleep") || lower.includes("late"))
      return <FiMoon className="text-indigo-500" />;
    return <FiAlertTriangle className="text-orange-500" />;
  }
  if (type === "upgrade") {
    if (lower.includes("morning")) return <FiSun className="text-teal-500" />;
    if (lower.includes("meal")) return <FiHeart className="text-teal-500" />;
    if (lower.includes("habit") || lower.includes("phone"))
      return <FiClock className="text-teal-500" />;
    return <BsStars className="text-teal-500" />;
  }
  return <FiActivity />;
};

const AnalysisModal = ({ isOpen, onClose, data }) => {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pb-24 md:pb-6 overflow-y-auto bg-gray-900/40 backdrop-blur-sm custom-scrollbar">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-gray-50 rounded-[2rem] shadow-2xl w-full max-w-4xl relative overflow-hidden flex flex-col my-auto"
          >
            {/* Header */}
            <div className="bg-white border-b border-gray-100 flex items-center justify-between px-6 py-4 sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="bg-teal-50 p-2 rounded-xl text-teal-600">
                  <BsStars size={20} />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-gray-800">
                  Your AI Analysis
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="p-6 md:p-8 space-y-8 overflow-y-auto max-h-[80vh] custom-scrollbar">
              {/* 1. Score Card Section */}
              <div className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
                {/* Circular Score (CSS Conic Gradient approach for simplicity and accuracy to mockup) */}
                <div
                  className="relative shrink-0 w-40 h-40 rounded-full flex items-center justify-center shadow-inner"
                  style={{
                    background: `conic-gradient(#10b981 ${(Number(data.score || 0) / 10) * 360}deg, #f3f4f6 0deg)`,
                  }}
                >
                  <div className="absolute inset-2 bg-white rounded-full flex flex-col items-center justify-center">
                    <span className="text-4xl font-extrabold text-gray-800 tracking-tighter">
                      {data.score || "-"}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                      Health Score
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 leading-tight">
                    {data.scoreMessage || "Score generated."}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                    {data.scoreSubtext ||
                      "Here is your detailed breakdown based on today's logged metrics."}
                  </p>

                  {/* Badges */}
                  {data.scoreTags && data.scoreTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {data.scoreTags.map((tag, i) => (
                        <span
                          key={i}
                          className={`px-3 py-1 text-xs font-bold rounded-full ${tag.color === "green" ? "bg-emerald-50 text-emerald-600" : tag.color === "blue" ? "bg-blue-50 text-blue-600" : "bg-orange-50 text-orange-600"}`}
                        >
                          ⚡ {tag.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 2. What You Did Very Well */}
              {data.goodPoints && data.goodPoints.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <FiCheckCircle className="text-teal-500" />
                    What You Did Very Well
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {data.goodPoints.map((item, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl p-5 border border-gray-100 flex gap-4 shadow-sm hover:shadow-md transition"
                      >
                        <div className="bg-emerald-50 text-emerald-500 p-3 rounded-xl h-12 w-12 flex items-center justify-center shrink-0">
                          {getDynamicIcon(item.title, "good")}
                        </div>
                        <div>
                          <h5 className="font-bold text-gray-800 mb-1">
                            {item.title}
                          </h5>
                          <p className="text-sm text-gray-500 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Areas to Improve */}
              {data.improvements && data.improvements.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <FiAlertTriangle className="text-orange-500" />
                    Areas to Improve
                  </h4>
                  <div className="grid gap-4">
                    {data.improvements.map((item, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl p-5 border border-gray-100 flex items-center gap-4 shadow-sm hover:shadow-md transition group"
                      >
                        <div className="bg-red-50 text-red-500 p-3 rounded-xl h-12 w-12 flex items-center justify-center shrink-0">
                          {getDynamicIcon(item.title, "improve")}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h5 className="font-bold text-gray-800">
                              {item.title}
                            </h5>
                            {item.priority && (
                              <span className="bg-orange-100 text-orange-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded text-opacity-90">
                                {item.priority}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Hormone Support Scorecard */}
              {data.scorecard && data.scorecard.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                      <FiActivity className="text-teal-500" />
                      Support Scorecard
                    </h4>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {data.scorecard.map((item, i) => (
                      <div
                        key={i}
                        className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-sm"
                      >
                        <span className="text-[10px] text-gray-400 font-medium uppercase mb-1">
                          {item.factor}
                        </span>
                        <span className="font-bold text-gray-800 mb-3 block">
                          {item.detail}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-3 py-1 rounded-full ${item.status?.toLowerCase().includes("good") ? "bg-emerald-100 text-emerald-700" : item.status?.toLowerCase().includes("moderate") ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}
                        >
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Simple Upgrades */}
              {data.upgrades && data.upgrades.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <BsStars className="text-teal-500" />
                    Simple Upgrades for Tomorrow
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {data.upgrades.map((item, i) => (
                      <div
                        key={i}
                        className="bg-[#f2faf9] border border-teal-50 rounded-2xl p-5 flex flex-col items-center text-center shadow-sm"
                      >
                        <div className="mb-3">
                          {getDynamicIcon(item.time, "upgrade")}
                        </div>
                        <span className="text-[10px] uppercase font-bold text-teal-600 tracking-wider mb-2">
                          {item.time}
                        </span>
                        <h5 className="font-bold text-gray-800 mb-2">
                          {item.title}
                        </h5>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          {item.action}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. Bottom Line */}
              {data.bottomLine && (
                <div className="bg-[#111827] text-white rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row gap-6 relative overflow-hidden shadow-xl mt-4">
                  <BsRobot className="absolute -right-10 -bottom-10 text-gray-800/50 w-64 h-64 rotate-[-15deg]" />

                  <div className="relative z-10 flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="bg-teal-500 w-3 h-3 rounded-sm"></div>
                      <h4 className="text-lg font-bold tracking-tight">
                        Bottom Line Summary
                      </h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base font-medium">
                      "{data.bottomLine}"
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AnalysisModal;

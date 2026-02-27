import { useState, useContext, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import AnalysisModal from "../components/AnalysisModal";

const Weekly = () => {
  const { user } = useContext(AuthContext);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rollupLoading, setRollupLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModalData, setActiveModalData] = useState(null);

  const handleOpenModal = (data) => {
    setActiveModalData(data);
    setIsModalOpen(true);
  };

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      try {
        const response = await fetch(
          `http://localhost:5000/api/analyze/history/${user.id}`,
        );
        if (!response.ok) throw new Error("Failed to fetch history");
        const data = await response.json();
        setLogs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [user]);

  const generateWeeklyRollup = async () => {
    if (!user) return;
    setRollupLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/analyze/weekly/${user.id}`,
        {
          method: "POST",
        },
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Failed to generate weekly rollup");
      handleOpenModal(data.weeklySummary);
    } catch (err) {
      alert(err.message);
    } finally {
      setRollupLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28 px-6 flex flex-col items-center pb-24 transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl mb-8 text-center"
      >
        <h1 className="text-4xl font-bold text-purple-700 mb-2">
          History & Weekly Rollup 📊
        </h1>
        <p className="text-gray-600">
          Review your past days and generate powerful macro-insights over 7-day
          milestones.
        </p>
      </motion.div>

      {error && <div className="text-red-500 mb-4">{error}</div>}

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8">
        {/* Left Column: Log History List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center justify-between">
            <span>Your Daily Logs</span>
            <span className="text-sm bg-pink-100 text-pink-700 px-3 py-1 rounded-full">
              {logs.length} Days
            </span>
          </h2>

          {loading ? (
            <p className="text-gray-500 animate-pulse mt-4">
              Loading your history...
            </p>
          ) : logs.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center border-dashed border-2 border-gray-200">
              <p className="text-gray-500">
                You haven't submitted any logs yet!
              </p>
            </div>
          ) : (
            <div className="max-h-[700px] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
              {logs.map((log) => (
                <motion.div
                  key={log._id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white shadow border border-gray-100 p-5 rounded-2xl flex flex-col gap-3"
                >
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="font-bold text-pink-600">
                      {new Date(log.createdAt).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                      {log.conditionLens || "Wellness"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm text-center">
                    <div className="bg-blue-50 p-2 rounded-lg">
                      💤 {log.sleepHours || 0}h
                    </div>
                    <div className="bg-orange-50 p-2 rounded-lg">
                      👣 {log.steps || 0}
                    </div>
                    <div
                      className="bg-purple-50 p-2 rounded-lg truncate"
                      title={log.mood}
                    >
                      {log.mood?.split(" ")[0] || "-"}
                    </div>
                  </div>

                  {/* Action Link to open Modal */}
                  <button
                    onClick={() => {
                      if (typeof log.aiAnalysis === "object") {
                        handleOpenModal(log.aiAnalysis);
                      } else {
                        alert(
                          "Detailed view unavailable for legacy older logs. Please generate a new log.",
                        );
                      }
                    }}
                    className="mt-2 text-sm font-bold text-pink-500 bg-pink-50 py-2 rounded-xl hover:bg-pink-100 transition"
                  >
                    View Full Analysis
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Weekly Rollup Generator */}
        <div className="flex flex-col gap-6">
          <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-3xl p-8 shadow-xl text-white text-center">
            <h2 className="text-3xl font-bold mb-3">Weekly AI Rollup 🎯</h2>
            <p className="text-purple-100 mb-6 font-medium">
              Ready to see the big picture? Generate a comprehensive insight
              report based on your last 7 days.
            </p>

            <button
              onClick={generateWeeklyRollup}
              disabled={rollupLoading || logs.length === 0}
              className={
                "w-full py-4 rounded-xl font-bold text-lg shadow-lg transition " +
                (rollupLoading || logs.length === 0
                  ? "bg-white/30 cursor-not-allowed"
                  : "bg-white text-purple-700 hover:bg-gray-50 hover:scale-[1.02]")
              }
            >
              {rollupLoading
                ? "Synthesizing Week..."
                : "Generate 7-Day Rollup ✨"}
            </button>

            {logs.length > 0 && logs.length < 3 && (
              <p className="text-xs mt-3 text-pink-200">
                You only have {logs.length} days. A full week gives better
                insights!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Central Modal Component for both History specific logs and the Weekly rollup */}
      <AnalysisModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={activeModalData}
      />
    </div>
  );
};

export default Weekly;

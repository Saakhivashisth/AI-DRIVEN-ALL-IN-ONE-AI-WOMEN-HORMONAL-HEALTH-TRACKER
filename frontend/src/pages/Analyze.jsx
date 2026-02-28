import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import AnalysisModal from "../components/AnalysisModal";

const Analyze = () => {
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    userId: user?.id || "",
    conditionLens: user?.conditionLens || "General Wellness",
    morning: "",
    breakfast: "",
    lunch: "",
    snacks: "",
    dinner: "",
    workout: "",
    steps: "",
    mood: "",
    sleepHours: "",
    notes: "",
  });

  const [analysis, setAnalysis] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAnalysis("");
    setError(null);

    try {
      const payload = { ...formData, userId: user?.id };

      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze day.");
      }

      setAnalysis(data.analysis);
      setIsModalOpen(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 
    bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-4xl"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Daily Wellness Check-In ✨
          </h1>
          <p className="text-slate-600 text-lg">
            Fill in your daily details and receive personalized insights.
          </p>
        </div>

        {/* Form */}
        <motion.form
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-white/90 via-pink-50 to-purple-100 
          backdrop-blur-xl 
          shadow-[0_25px_80px_rgba(236,72,153,0.25)] 
          border border-white/60
          rounded-[2.5rem] p-8 md:p-12 space-y-10"
        >
          {/* Condition */}
          <div>
            <label className="font-semibold text-slate-700 block mb-2">
              Current Health Focus
            </label>
            <select
              name="conditionLens"
              value={formData.conditionLens}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-white/80 border border-pink-200 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none"
            >
              <option>General Wellness</option>
              <option>PCOS</option>
              <option>Ovarian Cyst</option>
              <option>Thyroid</option>
              <option>Irregular Cycle</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-10">

            {/* Meals Section */}
            <div className="space-y-6">
              <h3 className="font-bold text-pink-600 text-lg">
                🥗 Meals & Nutrition
              </h3>

              {[
                { name: "morning", label: "Morning (After Waking Up)", example: "Warm lemon water + soaked almonds" },
                { name: "breakfast", label: "Breakfast", example: "Oats with chia seeds and fruits" },
                { name: "lunch", label: "Lunch", example: "2 rotis, dal, sabzi, salad" },
                { name: "snacks", label: "Evening Snacks", example: "Green tea and roasted makhana" },
                { name: "dinner", label: "Dinner", example: "Vegetable soup + paneer stir fry" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-slate-700 mb-2 font-medium">
                    {field.label}
                  </label>
                  <textarea
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    rows="2"
                    placeholder={`Example: ${field.example}`}
                    className="w-full px-4 py-3 bg-white/80 border border-pink-200 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
              ))}
            </div>

            {/* Lifestyle Section */}
            <div className="space-y-6">
              <h3 className="font-bold text-purple-600 text-lg">
                🏃‍♀️ Activity & Lifestyle
              </h3>

              <div>
                <label className="block text-slate-700 mb-2 font-medium">
                  Workout / Physical Activity
                </label>
                <input
                  type="text"
                  name="workout"
                  value={formData.workout}
                  onChange={handleChange}
                  placeholder="Example: 30 mins yoga + 15 mins walk"
                  className="w-full px-4 py-3 bg-white/80 border border-purple-200 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2 font-medium">
                  Steps Taken Today
                </label>
                <input
                  type="number"
                  name="steps"
                  value={formData.steps}
                  onChange={handleChange}
                  placeholder="Example: 7500"
                  className="w-full px-4 py-3 bg-white/80 border border-purple-200 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2 font-medium">
                  Sleep Duration (Hours)
                </label>
                <input
                  type="number"
                  step="0.5"
                  name="sleepHours"
                  value={formData.sleepHours}
                  onChange={handleChange}
                  placeholder="Example: 7.5"
                  className="w-full px-4 py-3 bg-white/80 border border-purple-200 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2 font-medium">
                  Mood Today
                </label>
                <select
                  name="mood"
                  value={formData.mood}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/80 border border-purple-200 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none"
                >
                  <option value="">Select your mood</option>
                  <option>Happy / Energetic</option>
                  <option>Stable / Calm</option>
                  <option>Stressed / Anxious</option>
                  <option>Tired / Fatigued</option>
                  <option>Sad / Low</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 mb-2 font-medium">
                  Additional Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Example: Mild cramps in evening, felt bloated after lunch"
                  className="w-full px-4 py-3 bg-white/80 border border-purple-200 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl text-white font-bold text-lg transition-all ${
              loading
                ? "bg-pink-300"
                : "bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 hover:shadow-lg"
            }`}
          >
            {loading ? "Generating Insights..." : "Analyze My Day ✨"}
          </button>
        </motion.form>

        <div className="text-center mt-12 text-slate-600 italic text-lg max-w-2xl mx-auto">
  "It’s not just what you eat, but how much you eat.
  Balanced portions create balanced hormones.
  Add quantities to your meals for deeper, smarter analysis."
</div>
      </motion.div>
      

      <AnalysisModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={analysis}
      />
    </div>
  );
};

export default Analyze;
import { useState } from "react";
import { motion } from "framer-motion";

const Analyze = () => {
  const [formData, setFormData] = useState({
    mood: "",
    sleepHours: "",
    exercise: "",
    stressLevel: "",
    notes: "",
  });

  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");

    try {
      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setFeedback(data.analysis || "AI could not generate response.");
    } catch (error) {
      setFeedback(
        "Server not connected. This is mock feedback: You did well today! Try improving your sleep schedule 💖"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-100 via-purple-100 to-pink-200 p-6 flex flex-col items-center">

      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-pink-700 mb-8 text-center"
      >
        Analyze Your Day with AI 🌸
      </motion.h1>

      {/* Form Card */}
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-xl space-y-4"
      >
        <input
          type="text"
          name="mood"
          placeholder="How was your mood today?"
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:outline-pink-400"
        />

        <input
          type="number"
          name="sleepHours"
          placeholder="Hours of sleep"
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:outline-pink-400"
        />

        <input
          type="text"
          name="exercise"
          placeholder="Exercise done"
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:outline-pink-400"
        />

        <input
          type="number"
          name="stressLevel"
          placeholder="Stress level (1-10)"
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:outline-pink-400"
        />

        <textarea
          name="notes"
          placeholder="Additional notes..."
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:outline-pink-400"
        />

        <button
          type="submit"
          className="w-full bg-pink-500 text-white py-3 rounded-xl font-semibold hover:bg-pink-600 transition duration-300"
        >
          Analyze My Day ✨
        </button>
      </motion.form>

      {/* Loading Animation */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 text-pink-600 font-semibold"
        >
          AI is analyzing your day...
        </motion.div>
      )}

      {/* Feedback Card */}
      {feedback && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 bg-white shadow-lg rounded-2xl p-6 max-w-xl w-full"
        >
          <h2 className="text-xl font-bold text-pink-600 mb-3">
            AI Feedback 💡
          </h2>
          <p className="whitespace-pre-line">{feedback}</p>
        </motion.div>
      )}
    </div>
  );
};

export default Analyze;
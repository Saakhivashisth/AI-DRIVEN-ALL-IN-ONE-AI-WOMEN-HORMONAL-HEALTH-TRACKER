export const analyzeDay = ({ workout, steps = 0, mood, condition }) => {
  let score = 5;
  const tips = [];

  // 🏃 Workout logic
  if (workout) {
    score += 2;
  } else {
    tips.push("Try to include at least 15–20 minutes of light movement.");
  }

  // 👣 Steps logic
  if (steps >= 8000) {
    score += 2;
  } else if (steps >= 5000) {
    score += 1;
  } else {
    tips.push("Increasing daily steps can improve mood and hormonal balance.");
  }

  // 😊 Mood logic
  if (mood === "Happy") score += 1;
  if (mood === "Tired") tips.push("Prioritize sleep and hydration.");
  if (mood === "Stressed")
    tips.push("Try 5 minutes of breathing or journaling to reduce stress.");
  if (mood === "Sad")
    tips.push("Reach out to someone you trust or take time for self-care.");

  // 🧬 Condition-based personalization
  if (condition === "PCOS") {
    tips.push("Balanced meals with protein can help regulate insulin.");
  }

  if (condition === "Thyroid") {
    tips.push("Consistent sleep and stress control support thyroid health.");
  }

  if (score > 10) score = 10;
  if (score < 1) score = 1;

  return {
    rating: score,
    tips,
    summary:
      tips.length === 0
        ? "Great balance today! Keep it up 💜"
        : "Here are small improvements you can try:",
  };
};
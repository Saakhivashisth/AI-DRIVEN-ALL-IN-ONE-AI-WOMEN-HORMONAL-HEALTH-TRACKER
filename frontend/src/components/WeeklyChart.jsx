import WeeklyChart from "../components/WeeklyChart";

const Weekly = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">
        Weekly Insights
      </h1>

      <WeeklyChart />
    </div>
  );
};

export default Weekly;
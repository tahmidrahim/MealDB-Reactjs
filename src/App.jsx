import { useEffect, useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.categories);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        MealDB React App
      </h1>

      {loading && (
        <p className="text-center text-2xl text-blue-700">Loading...</p>
      )}
      {error && (
        <p className="text-center text-2xl text-red-500">
          Something Went Wrong!!!
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {meals.map((meal, index) => (
          <Card key={index} meal={meal} />
        ))}
      </div>
    </div>
  );
};

export default App;

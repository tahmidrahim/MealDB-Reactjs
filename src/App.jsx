<<<<<<< HEAD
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
=======
import React, { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  console.log("Data fetching");

  return (
    <div>
      <h1 className="text-center m-5 font-bold">UserName's</h1> <hr />
      {data.map((user, index) => (
        <li key={index} className="list-none p-5">
          {user.id}. {user.name}
        </li>
      ))}
>>>>>>> 9d3d5bb35cd2bbaa45b105ebb815aa3f2db2d52b
    </div>
  );
};

export default App;

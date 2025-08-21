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
    </div>
  );
};

export default App;

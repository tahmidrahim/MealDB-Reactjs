import { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [login, setLogin] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLogin(true);

    setTimeout(() => {
      setLogin(false);
    }, 3000);
  };

  return (
    <>
      <form className="p-14 bg-gray-300 m-5 rounded-2xl" onSubmit={handleLogin}>
        <div className="text-center p-5">
          <label className="block mb-1 font-bold">Name :</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter your name"
            className="border-black border-2 rounded-md p-2 w-full max-w-xs"
          />
        </div>

        <div className="text-center ">
          <label className="block mb-1 font-bold">Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email"
            className="border-black border-2 rounded-md p-2 w-full max-w-xs mb-8"
          />
        </div>
        <button
          type="submit"
          className="block mx-auto px-4 py-2 bg-blue-500 text-white rounded"
        >
          Login
        </button>
      </form>

      {login && (
        <div className="text-center p-14 bg-red-600 m-5 rounded-2xl">
          <h1>User Login</h1> <br />
          <p>{name}</p>
          <p>{email}</p>
        </div>
      )}
    </>
  );
};

export default App;

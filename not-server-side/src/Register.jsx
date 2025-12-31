import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    if (password !== password2) {
      setError("Password doesn't match");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/users/register",
        { username, email, password }
      );
      navigate("/")
      setEmail("")
      setUsername("")
      setPassword("")
      setLoading(false)
    } catch (err) {
      setError(err.response.data.detail);
      setLoading(false)
    }
  };


  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [loading]);


  return (
    <div className="bg-blue-100 h-[100vh] flex items-center justify-center ">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center bg-white rounded gap-6 py-4 px-4 w-120 "
      >
        <h2 className="text-center  font-semibold flex text-2xl text-blue-500 py-5">Register Page</h2>

        {error && <p className="text-xl text-center text-red-500">{error}</p>}

        <input
          className="shadow-sm rounded-xl text-gray-600 border border-blue-500 shadow-gray-400 p-2 w-full"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="username"
        />

        <input
          className="shadow-sm rounded-xl text-gray-600 border border-blue-500 shadow-gray-400 p-2 w-full"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
        />

        <input
          className="shadow-sm rounded-xl text-gray-600 border border-blue-500 shadow-gray-400 p-2 w-full"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
        />

        <input
          className="shadow-sm rounded-xl text-gray-600 border border-blue-500 shadow-gray-400 p-2 w-full"
          type="password"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          placeholder="confirm password"
        />

        {loading && <div className="spinner"> </div>}

        <button
          type="submit"
          className="bg-blue-500 text-white font-semibold font-mono py-2 my-2 px-6 hover:bg-blue-400 text-xl duration-100 w-40 rounded-4xl"
        >
          Register
        </button>

        <div className="flex px-3 items-center w-full  justify-between ">
            <span>Already have an account? </span>
            <span><a href="/" className="text-blue-400 font-semibold">Login</a></span>
        </div>
      </form>
    </div>
  );
};

export default Register;

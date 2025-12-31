import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const body = new URLSearchParams();

  body.append("username", email);
  body.append("password", password)
  const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      });

      if (!response.ok) {
        setError("Invalid credentials");
        setLoading(false)
        return;
      }

      const data = await response.json();
      
      localStorage.setItem("access_token", data.access_token);


      navigate("/profile");
    } catch (err) {
      console.error(err);
      setLoading(false);
      setError("Something went wrong");
    }
  };

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error, success]);

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [loading]);

  return (
    <div className="flex items-center h-[100vh] bg-blue-100 justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center space-y-6 shadow-xl rounded-sm h-100 px-6 py-2 w-120 bg-white"
      >
        <h2 className="text-center py-5 text-2xl font-bold text-blue-500 ">
          Login Page
        </h2>

        {error && <p className="text-xl text-red-500 text-center">{error}</p>}
        {success && (
          <p className="text-xl text-green-500 text-center">{success}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="shadow-sm rounded-xl text-gray-600 border border-blue-500 shadow-gray-400 p-2 w-full"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="shadow-sm rounded-xl text-gray-600 border border-blue-500 shadow-gray-400 p-2 w-full"
        />

        {loading && <div className="spinner"> </div>}

        <button
          type="submit"
          className="bg-blue-500 text-white font-semibold font-mono py-2 px-6 hover:bg-blue-400 text-xl duration-100 w-40 rounded-4xl"
        >
          Login
        </button>


        <div className="flex px-3 items-center w-full  justify-between ">
            <span>Don't have an account? </span>
            <span><a href="/register" className="text-blue-400 font-semibold">Register</a></span>
        </div>

      </form>
    </div>
  );
};

export default Login;

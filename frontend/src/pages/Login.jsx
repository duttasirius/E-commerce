import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");

  const { backendUrl, token, setToken } = useContext(ShopContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      // SIGN UP
      if (currentState === "Sign Up") {
        const response = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);

          toast.success("ACCOUNT CREATED SUCCESSFULLY");
        } else {
          toast.error(response.data.message);
        }
      }

      // LOGIN
      else {
        const response = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);

          toast.success("LOGIN SUCCESSFUL");
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
      >
        {/* HEADING */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">{currentState}</h1>

          <p className="text-gray-500 mt-2">Welcome to Forever Store</p>
        </div>

        {/* NAME INPUT */}
        {currentState === "Sign Up" && (
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            placeholder="Enter Your Name"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 outline-none focus:border-black"
          />
        )}

        {/* EMAIL INPUT */}
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type="email"
          placeholder="Enter Email"
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 outline-none focus:border-black"
        />

        {/* PASSWORD INPUT */}
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password"
          placeholder="Enter Password"
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-2 outline-none focus:border-black"
        />

        {/* LINKS */}
        <div className="flex justify-between text-sm text-gray-600 mb-6">
          <p className="cursor-pointer hover:text-black">Forgot Password?</p>

          {currentState === "Login" ? (
            <p
              onClick={() => setCurrentState("Sign Up")}
              className="cursor-pointer hover:text-black font-medium"
            >
              Create Account
            </p>
          ) : (
            <p
              onClick={() => setCurrentState("Login")}
              className="cursor-pointer hover:text-black font-medium"
            >
              Login Here
            </p>
          )}
        </div>

        {/* LOGIN / SIGN UP BUTTON */}
        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition duration-300"
        >
          {currentState === "Login" ? "Sign In" : "Sign Up"}
        </button>

        {/* ADMIN LOGIN */}
        <div className="mt-6 text-center border-t border-gray-200 pt-5">
          <p className="text-sm text-gray-500 mb-2">
            Are you an administrator?
          </p>

          <a
            href="https://e-commerce-8ja9.vercel.app/"
            className="inline-block text-sm font-semibold text-black hover:underline"
          >
            Admin Login →
          </a>
        </div>
      </form>
    </div>
  );
};

export default Login;

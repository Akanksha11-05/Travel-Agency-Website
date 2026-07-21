import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Login = ({ switchForm, setIsLoggedIn, onLoginSuccess }) => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem(formData.email));


    if (!user) {
      alert("User not found! Please Sign Up.");
      return;
    }


    if (user.password !== formData.password) {
      alert("Incorrect Password!");
      return;
    }


    alert(`Welcome ${user.name} ✈️`);

    setIsLoggedIn(true);

    // Login successful hone ke baad Booknow ko inform karega
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };


  return (
    <>

      <form onSubmit={handleLogin} className="space-y-5">


        {/* Email */}
        <div>
          <label className="block mb-2 text-gray-700 font-medium">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>



        {/* Password */}
        <div>

          <label className="block mb-2 text-gray-700 font-medium">
            Password
          </label>


          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl p-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
            />


            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3.5 text-gray-500"
            >

              {showPassword 
                ? <EyeOff size={20}/> 
                : <Eye size={20}/>
              }

            </button>

          </div>

        </div>




        {/* Forgot Password */}
        <div className="text-right">

          <button
            type="button"
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot Password?
          </button>

        </div>




        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Login
        </button>




        {/* Sign Up Link */}
        <p className="text-center text-gray-600">

          Don't have an account?{" "}

          <button
            type="button"
            onClick={switchForm}
            className="text-blue-600 font-semibold hover:underline"
          >
            Sign Up
          </button>

        </p>


      </form>

    </>
  );
};


export default Login;
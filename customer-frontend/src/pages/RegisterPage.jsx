import React, { useState } from "react";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    birthday: "",
    contact: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registering user: ${form.fullName}`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen  from-[#fffbe6] to-white px-4">
      <div className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.15),_0_4px_12px_rgba(0,0,0,0.05)] rounded-2xl p-10 w-full max-w-[480px] text-center">
        <h1 className="text-[#ffeb3b] font-bold text-[2rem] mb-8 tracking-wide">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col text-left">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 mb-6">
            {/* Full Name */}
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-800">
                Full Name
              </label>
              <input
                name="fullName"
                type="text"
                placeholder="Enter full name"
                value={form.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-[#fafafa] text-gray-900 placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-800">
                Email
              </label>
              <input
                name="email"
                type="email"
                placeholder="Enter email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-[#fafafa] text-gray-900 placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-800">
                Password
              </label>
              <input
                name="password"
                type="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-[#fafafa] text-gray-900 placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all"
              />
            </div>

            {/* Birthday */}
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-800">
                Birthday
              </label>
              <input
                name="birthday"
                type="date"
                value={form.birthday}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-[#fafafa] text-gray-900
                           focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-800">
                Contact Number
              </label>
              <input
                name="contact"
                type="tel"
                placeholder="Enter contact number"
                value={form.contact}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-[#fafafa] text-gray-900 placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-800">
                Address
              </label>
              <input
                name="address"
                type="text"
                placeholder="Enter address"
                value={form.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-[#fafafa] text-gray-900 placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="relative border-t border-gray-300 my-6">
            <span className="absolute bg-white text-gray-500 text-sm px-3 -top-3 left-1/2 transform -translate-x-1/2">
              or
            </span>
          </div>

          {/* Google Sign Up */}
          <div className="flex flex-col items-center mb-6">
            <button
              type="button"
              onClick={() => alert("Google Sign Up clicked")}
              className="w-[55px] h-[55px] border-2 border-[#ffeb3b] rounded-full flex justify-center items-center
                         hover:bg-[#fffde7] transition-transform duration-200 hover:scale-105"
            >
              <img
                src="https://tse4.mm.bing.net/th/id/OIP.t1rsr55wqbF2BJfjO81tsQHaHl?pid=Api&P=0&h=180"
                alt="Google logo"
                className="w-[30px] h-[30px]"
              />
            </button>
            <p className="text-gray-700 text-sm mt-3">Sign up with Google</p>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-3 bg-[#ffeb3b] text-black font-bold rounded-lg tracking-wide text-base
                       hover:bg-[#fdd835] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all"
          >
            Register
          </button>

          {/* Login Link */}
          <p className="text-center text-sm mt-4 text-gray-700">
            Already have an account?{" "}
            <Link to="/" className="text-[#007bff] hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;

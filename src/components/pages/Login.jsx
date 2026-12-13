import { useState } from "react";
import { BsEye, BsEyeFill } from "react-icons/bs";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const { register, handleSubmit } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = () => {
    setSuccessMessage("Signed in. Redirecting...");
    setTimeout(() => navigate("/"), 1200);
  };

  return (
    <div
      className="flex-1 w-full flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12 bg-no-repeat bg-right bg-contain text-black"
      style={{
        backgroundImage: "url('/backgroundEllipse.png')",
      }}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xl">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            Login
          </h1>
          <p className="mt-2">
            Don't have an account?{" "}
            {
              <NavLink
                className="text-beryl hover:text-emerald-300 transition"
                to="/signUp"
              >
                Sign up
              </NavLink>
            }
          </p>
        </div>

        <div className="flex flex-col mb-4">
          <label className="mt-3 mb-2">Email</label>
          <input
            type="email"
            name="email"
            {...register("email", { required: true })}
            placeholder="Enter your email"
            className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
          ></input>
        </div>

        <div className="flex flex-col mb-4">
          <label className="mt-3 mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              {...register("password", { required: true })}
              placeholder="Enter password"
              className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 pl-4 pr-12 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
            ></input>
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide Password" : "Show Password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-beryl transition cursor-pointer"
            >
              {showPassword ? <BsEyeFill /> : <BsEye />}
            </button>
          </div>
        </div>

        <button
          className="w-full h-11 mt-3 disabled:opacity-50 disabled:cursor-not-allowed bg-black rounded-4xl  text-white enabled:hover:bg-beryl transition cursor-pointer"
          type="submit"
          disabled={Boolean(successMessage)}
        >
          Login
        </button>
        {successMessage && (
          <p className="text-beryl text-center font-medium mt-3">
            {successMessage}
          </p>
        )}
        <p className="flex flex-wrap text-center gap-x-1 justify-center mt-6">
          Forgot your password?
          {
            <NavLink
              className="px-1 text-beryl hover:text-emerald-300 transition"
              to=""
            >
              Reset password
            </NavLink>
          }
        </p>
      </form>
    </div>
  );
}

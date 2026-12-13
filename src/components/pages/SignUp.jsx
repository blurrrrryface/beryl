import { useState } from "react";
import { BsEye, BsEyeFill } from "react-icons/bs";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function SignUp() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = () => {
    setSuccessMessage("Account created. Redirecting...");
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
            Create account
          </h1>
          <p className="mt-2">
            Already have an account?{" "}
            {
              <NavLink
                className="text-beryl hover:text-emerald-300 transition"
                to="/login"
              >
                Login
              </NavLink>
            }
          </p>
        </div>

        <div className="flex flex-col mb-4">
          <label className="mt-6 mb-2">Name</label>
          <input
            type="text"
            name="firstName"
            {...register("firstName", { required: true })}
            placeholder="Enter your name"
            className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
          ></input>
        </div>

        <div className="flex flex-col mb-4">
          <label className="mt-6 mb-2">Surname</label>
          <input
            type="text"
            name="lastName"
            {...register("lastName", { required: true })}
            placeholder="Enter your surname"
            className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
          ></input>
        </div>

        <div className="flex flex-col mb-4">
          <label className="mt-3 mb-2">Email</label>
          <input
            type="email"
            name="email"
            {...register("email", { required: true })}
            placeholder="Enter your email"
            className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
          ></input>
        </div>

        <div className="flex flex-col mb-4">
          <label className="mt-3 mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              {...register("password", {
                required: true,
                minLength: {
                  value: 8,
                  message: "password must contain at least 8 characters",
                },
                pattern: {
                  value: /^[A-Z]/,
                  message: "Password must start with an uppercase character",
                },
              })}
              placeholder="Enter password"
              className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 pl-4 pr-12 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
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
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        <div className="flex flex-col mb-4">
          <label className="mt-3 mb-2">Confirm password</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              {...register("confirmPassword", {
                required: true,
                validate: (value) =>
                  value === getValues("password") || "Passwords do not match",
              })}
              placeholder="Confirm password"
              className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 pl-4 pr-12 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
            ></input>
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Hide Confirm Password"
                  : "Show Confirm Password"
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-beryl transition cursor-pointer"
            >
              {showConfirmPassword ? <BsEyeFill /> : <BsEye />}
            </button>
          </div>

          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
        <button
          className="w-full h-11 mt-3 disabled:opacity-50 disabled:cursor-not-allowed bg-black rounded-4xl  text-white enabled:hover:bg-beryl transition cursor-pointer"
          type="submit"
          disabled={Boolean(successMessage)}
        >
          Sign up
        </button>
        {successMessage && (
          <p className="text-beryl text-center font-medium mt-3">
            {successMessage}
          </p>
        )}
        <p className="flex flex-wrap text-center gap-x-1 justify-center mt-6">
          Already have an account?
          {
            <NavLink
              className="px-1 text-beryl hover:text-emerald-300 transition"
              to="/login"
            >
              Sign in
            </NavLink>
          }
        </p>
      </form>
    </div>
  );
}

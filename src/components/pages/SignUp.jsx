import { useState } from "react";
import { BsEye, BsEyeFill } from "react-icons/bs";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

//TODO: show/hide password
export default function SignUp() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const {
    register,
    handleSubmit,
    control,
    reset,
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

  const onSubmit = async (data) => {
    try {
      const response = await fetch("/api/v0.1.0/create_user", {
        method: "POST",
        body: new URLSearchParams({
          email: data.email,
          firstname: data.firstName,
          lastname: data.lastName,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error(result.error ?? result.message);
        return;
      }

      console.log(result.message);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Registration failed", error);
      setError("Unable to connect to the server. Please try again.");
    }
  };

  return (
    <div>
      <div
        className="w-full min-h-screen bg-no-repeat bg-right bg-contain text-black"
        style={{
          backgroundImage: "url('/backgroundEllipse.png')",
        }}
      >
        <div className="flex justify-center my-15">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <h1 className="text-4xl font-semibold">Create account</h1>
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
                className="w-150 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
              ></input>
            </div>

            <div className="flex flex-col mb-4">
              <label className="mt-6 mb-2">Surname</label>
              <input
                type="text"
                name="lastName"
                {...register("lastName", { required: true })}
                placeholder="Enter your surname"
                className="w-150 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
              ></input>
            </div>

            <div className="flex flex-col mb-4">
              <label className="mt-3 mb-2">Email</label>
              <input
                type="text"
                name="email"
                {...register("email", { required: true })}
                placeholder="Enter your email"
                className="w-150 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
              ></input>
            </div>

            <div className="flex flex-col mb-4">
              <label className="mt-3 mb-2">Password</label>
              <input
                type="password"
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
                className="w-150 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
              ></input>
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex flex-col mb-4">
              <label className="mt-3 mb-2">Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                {...register("confirmPassword", {
                  required: true,
                  validate: (value) =>
                    value === getValues("password") || "Passwords do not match",
                })}
                placeholder="Confirm password"
                className="w-150 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black"
              ></input>

              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
            <button
              className="w-150 h-11 mt-3 bg-black rounded-4xl  text-white hover:bg-beryl transition cursor-pointer"
              type="submit"
            >
              Sign up
            </button>
            <p className="flex justify-center mt-6">
              Already have an account?
              {
                <NavLink
                  className="px-1 text-beryl hover:text-emerald-300 transition"
                  to=""
                >
                  Sign in
                </NavLink>
              }
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

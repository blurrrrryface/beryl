import { useState } from "react";
import { BsEye, BsEyeFill } from "react-icons/bs";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function Login() {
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
      email: "",
      password: "",
    },
  });

  const onSubmit = () => {
    alert("Login successful!");
    navigate("/");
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
              <h1 className="text-4xl font-semibold">Login</h1>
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
                type="text"
                name="email"
                {...register("email", { required: true })}
                placeholder="Enter your email"
                className="w-150 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
              ></input>
            </div>

            <div className="flex flex-col mb-4">
              <label className="mt-3 mb-2">Password</label>
              <input
                type="password"
                name="password"
                {...register("password", { required: true })}
                placeholder="Enter password"
                className="w-150 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
              ></input>
            </div>

            <button
              className="w-150 h-11 mt-3 bg-black rounded-4xl  text-white hover:bg-beryl transition cursor-pointer"
              type="submit"
            >
              Login
            </button>
            <p className="flex justify-center mt-6">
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
      </div>
    </div>
  );
}

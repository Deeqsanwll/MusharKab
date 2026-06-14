import { useState } from "react";
import { Link } from "react-router-dom";
import Custombtn from "../components/Custombtn";
const Signin = () => {
  const [inputform, setinputform] = useState({ email: "", password: "" });
  const [loading, setloading] = useState(false);
  const Handlesubmit = async (e) => {
    e.preventDefault();
    setloading(true);
    setloading(false);
  };

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900">
              Login to Your account
            </h2>
          </div>

          <form className="mt-8 space-y-6" onSubmit={Handlesubmit}>
            <div className="space-y-4 rounded-md shadow-sm">
              <div>
                <label
                  for="email-address"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email address
                </label>
                <input
                  placeholder="Enter Your E-mail"
                  value={inputform.email}
                  onChange={(e) =>
                    setinputform({ ...inputform, email: e.target.value })
                  }
                  id="email-address"
                  name="email"
                  type="email"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                />
                
              </div>
              <div>
                <label
                  for="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <input
                  placeholder="Enter aYour Password"
                  value={inputform.password}
                  onChange={(e) =>
                    setinputform({ ...inputform, password: e.target.value })
                  }
                  id="password"
                  name="password"
                  type="password"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <label
                  for="remember-me"
                  className="ml-2 block text-sm text-gray-900"
                >
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <Link
                  to="forgetpass"
                  className="font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Forgot password?
                </Link>
              </div>
            </div>
            <Custombtn keyboard="Signin" loading={loading} disable={loading} />
          </form>

          <p className="mt-2 text-center text-sm text-gray-600">
            I dont have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Signup
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Signin;

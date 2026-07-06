import { ChangeEvent, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SignUpParams } from "@tavish_batra/blog-common";

import { LabelledInput } from "../components/LabelledInput";
import { Quote } from "../components/Quote";
import { AuthHeader } from "../components/AuthHeader";
import { useAuth } from "../context/useAuth";

const Signup = () => {
  const [userData, setUserData] = useState<SignUpParams>({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setUserData((c) => ({
      ...c,
      [e.target.name]: e.target.value,
    }));
  }, []);

  const sendRequest = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      await signup(userData);
      navigate("/blogs");
    } catch (error) {
      setError("Invalid email or password. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [navigate, signup, userData]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      <div className="h-screen justify-center flex flex-col">
        <div className="flex justify-center">
          <div>
            <AuthHeader type="signup" />
            <div className="mt-6">
              <LabelledInput
                label="Name"
                placeholder="Enter your name"
                name="name"
                onChange={handleChange}
              />

              <LabelledInput
                label="Email"
                placeholder="xyz@example.com"
                type="email"
                name="email"
                onChange={handleChange}
              />
              <LabelledInput
                label="Password"
                placeholder=""
                type="password"
                name="password"
                onChange={handleChange}
              />
              {error && <p className="text-red-500 mt-2">{error}</p>}
              <button
                type="button"
                disabled={loading}
                className="w-full mt-4 text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
                onClick={sendRequest}
              >
                {loading ? "Signing up..." : "Sign Up"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden lg:block">
        <Quote />
      </div>
    </div>
  );
};

export default Signup;

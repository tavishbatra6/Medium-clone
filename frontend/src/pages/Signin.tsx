import { ChangeEvent, useCallback, useState } from "react";
import { SignInParams } from "@tavish_batra/blog-common";

import { Quote } from "../components/Quote";
import { LabelledInput } from "../components/LabelledInput";
import { AuthHeader } from "../components/AuthHeader";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Signin = () => {
  const [userData, setUserData] = useState<SignInParams>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const { signin } = useAuth();
  const navigate = useNavigate();

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setUserData((c) => ({
      ...c,
      [e.target.name]: e.target.value,
    }));
  }, []);

  const sendRequest = useCallback(async () => {
    setLoading(true);
    try {
      if (!userData.email.trim() || !userData.password.trim()) {
        throw new Error("Email and password are required");
      }
      await signin(userData);
      navigate("/blogs");
    } catch (error) {
      console.log("Caught Error:", error);
    } finally {
      setLoading(false);
    }
  }, [navigate, signin, userData]);

  return (
    <div className="grid grid-cols-2">
      <div className="h-screen justify-center flex flex-col">
        <div className="flex justify-center">
          <div>
            <AuthHeader type="signin" />
            <div className="mt-6">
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
              <button
                type="button"
                disabled={loading}
                className="w-full mt-4 text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 "
                onClick={sendRequest}
              >
                {loading ? "Signing in..." : "Sign In"}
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

export default Signin;

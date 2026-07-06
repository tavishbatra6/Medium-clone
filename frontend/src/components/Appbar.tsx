import { useState } from "react";
import { Link } from "react-router-dom";

import { Avatar } from "./Avatar";
import { useAuth } from "../context/useAuth";

export const Appbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const [showDropDown, setShowDropDown] = useState(false);

  return (
    <div className="border-b flex justify-between items-center px-10 py-4">
      <div className="cursor-pointer text-2xl">
        <Link to={"/blogs"}>Medium</Link>
      </div>
      <div>
        {isLoggedIn ? (
          <div>
            <Link to={"/publish"}>
              <button
                type="button"
                className="mr-2 focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
              >
                New
              </button>
            </Link>

            <button
              className="inline-flex items-center"
              type="button"
              onClick={() => {
                setShowDropDown((prevValue) => !prevValue);
              }}
            >
              <Avatar name={user?.name || "Annonymous"} size={"big"} />
            </button>

            {showDropDown && (
              <div className="absolute right-2 mt-2 w-48 bg-white divide-y divide-gray-100 rounded-lg shadow-sm z-50">
                <div className="px-4 py-3 text-sm text-gray-900">
                  <div>{user?.name}</div>
                  <div className="font-medium truncate">{user?.email}</div>
                </div>
                <ul
                  className="py-2 text-sm text-gray-700"
                  aria-labelledby="dropdownInformationButton"
                >
                  <li>
                    <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                      Profile
                    </a>
                  </li>
                </ul>
                <div className="py-2">
                  <a
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={logout}
                  >
                    Sign out
                  </a>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <Link to={"/signin"}>
              <button
                type="button"
                className="mr-2 focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
              >
                Sign in
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

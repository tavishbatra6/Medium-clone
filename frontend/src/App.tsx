import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

const Signup = lazy(() => import("./pages/Signup.tsx"));
const Publish = lazy(() => import("./pages/Publish.tsx"));
const Signin = lazy(() => import("./pages/Signin.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const Blogs = lazy(() => import("./pages/Blogs.tsx"));
import { Appbar } from "./components/Appbar";
import { ProtectedRoutes } from "./components/ProtectedRoutes";
import { Spinner } from "./components/Spinner";
import { useAuth } from "./context/useAuth";

function App() {
  const { isLoading, isLoggedIn } = useAuth();

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className="mb-6">
      <BrowserRouter>
        <Appbar />
        <Routes>
          <Route
            path="/"
            element={
              <Suspense fallback={<Spinner />}>
                <Navigate to="/blogs" replace />
              </Suspense>
            }
          />
          <Route
            path="/signup"
            element={
              <Suspense fallback={<Spinner />}>
                {isLoggedIn ? <Navigate to="/blogs" replace /> : <Signup />}
              </Suspense>
            }
          />
          <Route
            path="/signin"
            element={
              <Suspense fallback={<Spinner />}>
                {isLoggedIn ? <Navigate to="/blogs" replace /> : <Signin />}
              </Suspense>
            }
          />
          {["/blog/:id", "/edit/:id"].map((path, index) => {
            return (
              <Route
                path={path}
                element={
                  <Suspense fallback={<Spinner />}>
                    <Blog path={path} />
                  </Suspense>
                }
                key={index}
              />
            );
          })}
          <Route element={<ProtectedRoutes />}>
            <Route
              path="/publish"
              element={
                <Suspense fallback={<Spinner />}>
                  <Publish />
                </Suspense>
              }
            />
            <Route
              path="/blogs"
              element={
                <Suspense fallback={<Spinner />}>
                  <Blogs />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

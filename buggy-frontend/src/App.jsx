import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NavBar from "./components/navbar";
import { Home1, Home2 } from "./components/home";
import { Scan } from "./components/scan";
import Splash from "./components/starting/idx"; // المسار الصحيح
import { useState, useEffect } from "react";
import { Login } from "./components/auth/Login";
import { Register } from "./components/auth/Register";
import { Reports } from "./components/reports";
import { Settings } from "./components/settings";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <NavBar />
          <Home1 />
          <Home2 />
        </>
      ),
    },
    {
      path: "/scan",
      element: (
        <>
          <NavBar />
          <Scan />
        </>
      ),
    },
    {
      path: "/reports",
      element: (
        <>
          <NavBar />
          <Reports />
        </>
      )
    },
    {
      path: "/settings",
      element: (
        <>
          <NavBar />
          <Settings />
        </>
      )
    },
    {
      path: "/register",
      element: <Register />
    },
    {
      path: "/login",
      element: <Login />
    }
  ]);

  return showSplash ? <Splash onFinish={() => setShowSplash(false)} /> : <RouterProvider router={router} />;
}

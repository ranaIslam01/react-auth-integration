import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import Register from "../Pages/Register";
import SignUp from "../Pages/SignUp";
import Login from "../Pages/Login";
import Order from "../Pages/Order";
import Profile from "../Pages/Profile";
import PrivetRoute from "./PrivetRoute";

export const Router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true,
          element: <PrivetRoute><Home></Home></PrivetRoute>
         
         },
      { path: "/sign-up", Component: SignUp },
      { path: "/login", Component: Login },
      // { path: "/order", Component: Order },
      {
         path: "order",
         element: <PrivetRoute><Order></Order></PrivetRoute>
      }
    ],
  },
]);

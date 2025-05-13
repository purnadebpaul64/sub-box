import { createBrowserRouter } from "react-router";
import HomePage from "../Pages/HomePage";
import Layout from "../Layout/Layout";
import SubsDetails from "../Components/SubsDetails";
import ErrorPage from "../Pages/ErrorPage";
import Login from "../Components/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children: [
      {
        path: "/",
        element: <HomePage></HomePage>,
        loader: () => fetch("/boxdata.json"),
      },
      {
        path: "/subscription/:id",
        element: <SubsDetails></SubsDetails>,
        loader: () => fetch("/boxdata.json"),
      },
    ],
  },
  {
    path: "*",
    Component: ErrorPage,
  },
  {
    path: "/login",
    Component: Login,
  },
]);

export default router;

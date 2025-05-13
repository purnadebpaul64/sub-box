import { createBrowserRouter } from "react-router";
import HomePage from "../Pages/HomePage";
import Layout from "../Layout/Layout";
import SubsDetails from "../Components/SubsDetails";
import ErrorPage from "../Pages/ErrorPage";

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
]);

export default router;

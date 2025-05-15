import { createBrowserRouter } from "react-router";
import HomePage from "../Pages/HomePage";
import Layout from "../Layout/Layout";
import SubsDetails from "../Components/SubsDetails";
import ErrorPage from "../Pages/ErrorPage";
import Login from "../Components/Login";
import AuthLayout from "../Layout/AuthLayout";
import Registration from "../Components/Registration";
import MyProfile from "../Pages/MyProfile";
import PrivateRoute from "../Providers/PrivateRoute";
import OffersPage from "../Pages/OffersPage";
import Terms from "../Pages/Terms";
import Policy from "../Pages/policy";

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
        element: (
          <PrivateRoute>
            <SubsDetails></SubsDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("/boxdata.json"),
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "/offers",
        element: (
          <PrivateRoute>
            <OffersPage></OffersPage>
          </PrivateRoute>
        ),
        loader: () => fetch("/boxdata.json"),
      },
      {
        path: "/termsandcondition",
        element: <Terms></Terms>,
      },
      {
        path: "/policy",
        element: <Policy></Policy>,
      },
    ],
  },
  {
    path: "*",
    Component: ErrorPage,
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth",
        Component: Login,
      },
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/registration",
        Component: Registration,
      },
    ],
  },
]);

export default router;

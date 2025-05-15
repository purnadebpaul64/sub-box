import { Link, NavLink, useNavigation } from "react-router";
import logo from "../assets/Subsbox.png";
import { use } from "react";
import { AuthContext } from "../Providers/AuthProviders";
import { toast } from "react-toastify";

const Navbar = () => {
  const { state } = useNavigation();
  const { user, logOut } = use(AuthContext);
  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Loged out successfully");
      })
      .catch((error) => {
        toast.error(error);
      });
  };
  return (
    <div>
      <div className="navbar">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="mr-3 lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink to={"/"} className="px-3 py-1.5">
                Home
              </NavLink>
              {user && (
                <NavLink to={"/my-profile"} className="px-3 py-1.5 rounded-md">
                  My Profile
                </NavLink>
              )}
              {user && (
                <NavLink to={"/offers"} className="px-3 py-1.5 rounded-md">
                  Today Offers
                </NavLink>
              )}
            </ul>
          </div>
          <Link to={"/"} className="w-3/6 lg:w-2/6">
            <img src={logo} alt="" />
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-3 px-1 font-bold">
            <NavLink to={"/"} className="px-3 py-1.5 rounded-md">
              Home
            </NavLink>
            {user && (
              <NavLink to={"/my-profile"} className="px-3 py-1.5 rounded-md">
                My Profile
              </NavLink>
            )}
            {user && (
              <NavLink to={"/offers"} className="px-3 py-1.5 rounded-md">
                Today Offers
              </NavLink>
            )}
          </ul>
        </div>
        <div className="navbar-end flex gap-3">
          {user && (
            <div className="tooltip tooltip-bottom" data-tip={user.displayName}>
              <div>
                <img
                  className="w-10 h-10 rounded-full"
                  src={user.photoURL}
                  alt=""
                />
              </div>
            </div>
          )}
          {user ? (
            <button
              onClick={handleLogout}
              className="btn btn-secondary text-accent font-bold"
            >
              Logout
            </button>
          ) : (
            <Link
              to={"/auth/login"}
              className="btn btn-secondary text-accent font-bold"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

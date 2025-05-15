import React, { use } from "react";
import { AuthContext } from "../Providers/AuthProviders";
import { useNavigate } from "react-router";
import { Helmet } from "react-helmet-async";
import toast from "daisyui/components/toast";

const MyProfile = () => {
  const navigate = useNavigate();
  const { user, setUser, updateUser } = use(AuthContext);
  const handleUserUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        // navigate("/");
      })
      .catch((error) => {
        toast.error(error);
        setUser(user);
      });
  };

  return (
    <>
      <Helmet>
        <title>User Profile</title>
      </Helmet>
      <div className="my-12 ">
        <h1 className="text-3xl font-semibold">
          Hey! <span className="text-primary">{user && user.displayName}</span>{" "}
          See Your Profile
        </h1>
        <div className="divider"></div>
        <div className="w-11/12">
          <p className="text-lg">
            <span className="font-semibold">Display Name :</span>{" "}
            {user.displayName}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Email Address :</span> {user.email}
          </p>
          <p>
            <span className="font-semibold text-lg">Photo URL : </span>{" "}
            {user.photoURL}
          </p>
        </div>
        <div className="mt-5">
          <form
            onSubmit={handleUserUpdate}
            className="fieldset bg-base-200 border-primary rounded-box md:w-sm border p-4"
          >
            <legend className="fieldset-legend justify-center text-xl font-bold">
              Update Profile
            </legend>

            <label className="label font-semibold">Name</label>
            <input
              type="text"
              defaultValue={user && user.displayName}
              className="input w-full"
              placeholder="New Name"
              name="name"
            />

            <label className="label font-semibold">Photo URL</label>
            <input
              type="text"
              defaultValue={user && user.photoURL}
              className="input w-full"
              placeholder="New Photo URL"
              name="photo"
            />

            <button type="submit" className="btn btn-neutral mt-4">
              Update Now
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default MyProfile;

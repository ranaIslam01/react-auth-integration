import React from "react";
import { use } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import Button from "../Components/Button";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => toast.success("Sign out successful"))
      .catch((err) => console.log(err));
  };

  return (
    <nav className="flex flex-row flex-wrap justify-around py-6 items-center text-lg bg-gray-300 shadow-md font-semibold">
      {user && (
        <NavLink className="text-xl font-bold font-serif" to="/">
          Home
        </NavLink>
      )}

      <div className="space-x-6">
        {user ? (
          ""
        ) : (
          <>
            <Button to="/sign-up">Sign Up</Button>
            <Button to="/login">Log In</Button>
          </>
        )}

        {user && <Button to="/order">Order</Button>}
      </div>

      {user && (
        <div className="flex flex-row items-center gap-3 border p-1 rounded-md">
          <p>{user.email}</p>

          {/* Sign out button using Button component */}
          <Button
            as="link"
            onClick={handleSignOut}
            className="bg-black hover:bg-blue-500"
          >
            Sign Out
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import React from "react";
import { Link, NavLink } from "react-router-dom";

const Button = ({ to, children, onClick, className = "", as = "nav" }) => {
  const baseStyle =
    "px-6 cursor-pointer py-2 bg-blue-400 hover:bg-blue-500 duration-200 ease-in-out text-white rounded-md font-semibold";

  // as="nav" => NavLink, as="link" => Link
  if (as === "link") {
    return (
      <Link onClick={onClick} className={`${baseStyle} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <NavLink to={to} className={`${baseStyle} ${className}`}>
      {children}
    </NavLink>
  );
};

export default Button;

import React from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <div>
      <nav className="bg-blue-500 text-white p-4 flex justify-between">
        <h1 className="text-2xl font-bold">My App</h1>
        <div className="flex gap-6">
         <Link to={'/'}>Login</Link>
         <Link to={'/r'}>Reg</Link>
         <Link to={'/t'}>Table</Link>
         <Link to={'/c'}>Card</Link>

        </div>
      </nav>
    </div>
  );
};

export default Navbar;

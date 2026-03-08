import React from "react";
import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-blue-500 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        <Link className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1170/1170576.png"
            alt="E-commerce Logo"
            className="w-10 h-10 rounded-full shadow-md"
          />
          <span className="text-white font-extrabold text-xl">
            ShopVerse 🌍
          </span>
        </Link>

        <nav className=" md:flex gap-8">
          <Link
            to="/"
            className="text-white font-semibold hover:underline hover:underline-offset-4 transition-all duration-200"
          >
            Home
          </Link>
          <Link
            to="/"
            className="text-white font-semibold hover:underline hover:underline-offset-4 transition-all duration-200 hidden md:block"
          >
            Products
          </Link>
        </nav>

        <div className="flex items-center">
          <AddToCart />
        </div>
      </div>
    </header>
  );
};

export default Header;

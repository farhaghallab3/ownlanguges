"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "../ui/button";
import { handleLogout } from "@/app/actions";
import { useRouter } from "next/compat/router";

const Navbar = () => {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading, setUser } = useAuth();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  if (loading) return <div>Loading...</div>;

  const handleLogoutClick = async () => {
    setUser(null);
    await handleLogout();
  };

  return (
    <div className="w-full border-b border-gray-200">
      {/* desktop */}
      <nav className="responsive-component justify-between py-4 hidden md:flex items-center">
        <div className="font-bold text-xl">Logo</div>

        <ul className="flex gap-4 *:hover:text-primary *:hover:cursor-pointer">
          <li>Home</li>
          <li>Learning</li>
          <li>Text to Speech</li>
          <li>Speech to Text</li>
        </ul>

        {user ? (
          <>
            <p>Hello {user.name}</p>
            <Button onClick={handleLogoutClick}>Logout</Button>
          </>
        ) : (
          <Link href="/login">
            <button className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/80 cursor-pointer">
              Login
            </button>
          </Link>
        )}
      </nav>

      {/* mobile */}
      <nav className="md:hidden py-4 px-4 flex justify-between items-center">
        <div className="font-bold text-xl">Logo</div>

        <button onClick={toggleMenu} className="text-2xl focus:outline-none">
          {menuOpen ? "X" : "☰"}
        </button>
      </nav>

      {/* mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3 slide-down">
          <ul className="flex flex-col gap-3 *:hover:text-primary *:hover:cursor-pointer">
            <li>Home</li>
            <li>Learning</li>
            <li>Text to Speech</li>
            <li>Speech to Text</li>
          </ul>

          <button className="mt-4 w-full bg-primary text-white px-4 py-2 rounded hover:bg-primary/80 cursor-pointer">
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;

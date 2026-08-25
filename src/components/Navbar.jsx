import React from "react";
import Link from "./Link";
import { useState } from "react";
function Navbar() {
  const links = [
    { text: "Book",dropdown:false },
    { text: "Manage Booking",dropdown:true},
    { text: "Business Rentals",dropdown:false},
    { text: "Avis Preferred",dropdown:false},
    { text: "Deals",dropdown:false },
  ];

  const elinks = [
    { text: "EN",dropdown:false },
    { text: "Sign in or Join",dropdown:false },
    
  ];
  return (
    <nav className="flex justify-around items-center border-red-500 border-t-2 p-2">
      <div className="text-4xl font-bold text-red-500 ">AVIS</div>
      <ul className="flex gap-6 font-semibold">
        {links.map((link) => (
          <Link value={link} />
        ))}
      </ul>
      <ul className="flex gap-4 font-semibold">
        {elinks.map((link) => (
          <Link value={link} />
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;

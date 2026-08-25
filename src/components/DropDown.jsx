import React from "react";

function DropDown({ links }) {
  
  return (
    <div>
      {links.map((link) => (
        <li>{link}</li>
      ))}
    </div>
  );
}

export default DropDown;

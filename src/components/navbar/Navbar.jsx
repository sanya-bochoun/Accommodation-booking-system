import React from "react";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import DropdownListMenu from "./DropdownListMenu";

const Navbar = () => {
  return (
    <nav>
      <div className="flex flex-col items-center justify-between py-4 px-24 sm:flex-row sm:gap-4">
        <Logo />
        <SearchBar />
        <DropdownListMenu />
      </div>
    </nav>
  );
};

export default Navbar;

import React from "react";
import { Input } from "../ui/input";
import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
      <Input
        type="text"
        placeholder="Search for a hotel"
        className=" max-w-sm sm:w-96 sm:mt-4 sm:mb-4 pl-10"
      />
    </div>
  );
};

export default SearchBar;

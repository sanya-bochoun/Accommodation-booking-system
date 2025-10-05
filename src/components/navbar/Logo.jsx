import React from "react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Button variant="ghost" asChild className="text-2xl font-bold ">
      <Link to="/">TazzyoBooking.</Link>
    </Button>
  );
};

export default Logo;

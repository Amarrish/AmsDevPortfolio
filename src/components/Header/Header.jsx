import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import logo from "../../assets/logo.png";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";
import MenuItems from "./MenuItems";
import HeaderRightContent from "./HeaderRightContent";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md text-white">
      <div className="flex h-12 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2 shadow-2xl shadow-purple-800">
          <Avatar>
            <AvatarImage src={logo} />
            <AvatarFallback>AMS</AvatarFallback>
          </Avatar>
        </Link>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden bg-black">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="w-full max-w-xs bg-black text-white">
            <MenuItems />
            <HeaderRightContent />
          </SheetContent>
        </Sheet>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 ">
          <MenuItems />
          <HeaderRightContent />
        </div>
      </div>
    </header>
  );
};

export default Header;

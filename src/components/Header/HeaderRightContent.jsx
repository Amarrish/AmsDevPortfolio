import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import { Link } from "react-router-dom";
import { Github, CircleEllipsis, MailOpen, Linkedin, Instagram, MessageCircle } from "lucide-react";

const HeaderRightContent = () => {
  const connectItems = [
    { label: "Gmail", icon: MailOpen },
    { label: "LinkedIn", icon: Linkedin },
    { label: "Instagram", icon: Instagram },
    { label: "WhatsApp", icon: MessageCircle },
  ];

  return (
    <div className="flex items-center gap-4 flex-wrap">
      
      {/* GitHub Logo */}
      <Link to="/contact" className="flex items-center">
        <Github />
      </Link>

      {/* Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <CircleEllipsis className="cursor-pointer " />
        </DropdownMenuTrigger>

        <DropdownMenuContent side="right" className="w-56 bg-black text-white">
          <DropdownMenuLabel>Connect Me</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {connectItems.map(({ label, icon: Icon }) => (
            <DropdownMenuItem key={label}>
              <Icon className="mr-2 h-4 w-4" />
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default HeaderRightContent;

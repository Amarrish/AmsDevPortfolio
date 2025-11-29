import React from 'react'
import { headerlist } from '@/config/Configs';
import { Label } from "../ui/label";


  function handleNavigate() {
  }


const MenuItems = () => {
  return (
     <nav className="flex flex-col mb-3 lg:mb-0 lg:items-center gap-6 lg:flex-row">
      {headerlist.map((menuItem) => (
        <Label onClick={() => handleNavigate(menuItem)} className="text-md font-medium cursor-pointer " 
        key={menuItem.id} >
       {menuItem.label}
        </Label>
      ))}
    </nav>
  )
}

export default MenuItems


import { RiPuzzle2Line } from "react-icons/ri";
import { TbPuzzle2 } from "react-icons/tb";
import type { IconType } from "react-icons";
import BranchDropDown from "./BranchDropDown";
import HoverMenu from "./HoverMenu";

type BranchOption = {
    image: string,
    label: string,
    value: string,
};

type navBranches = BranchOption[];

const branches:navBranches = [
  {   image:"part_manager_248.png", label: "PartManager", value: "PartManager" },
];

type Option = {
    label: string
    link: string
};

type Menu = {
    title: string
    icon: IconType,
    options: Option[]
};

type NavMenu = Menu[];

const navMenu:NavMenu = [
  {
    title: "Peças",
    icon: RiPuzzle2Line,
    options:
    [
      {
        label: "Criar",
        link: "/parts/create"
      },
      {
        label: "Consultar",
        link: "/parts/search"
      }
    ]
  },
    {
    title: "Produtos (PTS)",
    icon: TbPuzzle2,
    options:
    [
      {
        label: "Consultar",
        link: "/product/search"
      }
    ]
  },
]


function NavBar() {
  return (
    <nav className="bg-white h-full w-16 flex flex-col gap-2 z-40">
        <BranchDropDown options={branches} defaultValue="PartManager" onClick={()=>{}}/>
        <div className="flex-1 border-t border-gray-200 pt-4">
            {navMenu.map((menu, index) => (
                <HoverMenu key={index} menu={menu} />
            ))}
        </div>
    </nav>
  )
}

export default NavBar
import { useEffect, useState, useRef } from "react";
import { MdKeyboardArrowUp, MdKeyboardArrowDown  } from "react-icons/md";

type Option = {
  image: string,
  label: string,
  value: string
}

type BranchDropDownProps = {
  options: Option[],
  defaultValue: string,
  onClick: (option: Option) => void
}

function BranchDropDown({ options, defaultValue, onClick }: BranchDropDownProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Option>(() => (
    options.find(option => option.value == defaultValue) ?? options[0]
  ));

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if(ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
     document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  })

  function handleSwitch(option:Option) {
    setSelected(option);
    setOpen(false);
    
    onClick(option);
  }

  return (
    <div className="relative p-2" ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <div className="relative p-2 border border-gray-200 rounded-lg flex items-center justify-center gap-2 select-none shadow-sm">
        <img src={`/images/logos/${selected.image}`} className="h-7" alt="" />
      </div>
      <div className={`absolute right-0 translate-x-full top-2 ${open ? "" : "hidden"}`}>
        <ul className="bg-white shadow-md rounded-lg translate-x-2 w-64 overflow-hidden" >
        {options.map(option => (
          <li key={option.value} className="relative p-2 flex items-center gap-2 select-none cursor-pointer hover:bg-gray-50" onClick={() => handleSwitch(option)}>
            <img src={`/images/logos/${option.image}`} className="h-7" alt="" />
            <span>{option.label}</span>
            <div className="absolute right-2">
              <MdKeyboardArrowUp className="text-xl translate-y-1 text-gray-400" />
              <MdKeyboardArrowDown className="text-xl -translate-y-1 text-gray-400" />
            </div>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

export default BranchDropDown
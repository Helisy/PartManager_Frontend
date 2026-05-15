import { useState } from "react"

type InputWithUnityV1Props = {
  label: string;
  value: number;
  callBack: (value:number) => void;
}

function InputWithUnityV1({ label, value, callBack }:InputWithUnityV1Props) {
  const [draft, setDraft] = useState<string>(value.toString());
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value
      .replace(/[^0-9.,]/g, "")
      .replace(/([.,].*)[.,]/g, "$1")
      .replace(".", ",")

    setDraft(raw);
  };

  const handleBlur = () => {
    setIsFocused(false);

    const numeric = Number(draft.replace(",", "."));
    const safeNumber = isNaN(numeric) ? 0 : numeric;

    setDraft(String(safeNumber));

    callBack(safeNumber);
  };

  const handleFocus = () => {
    setIsFocused(true);
    setDraft(String(value));
  };

  const displayValue = isFocused ? draft : `${value.toString().replace(".", ",")} mm`;

  return (
    <div className="flex items-center w-full">
    <span className="text-primary-darker text-xs">{label}</span>
    <div className="flex gap-1 w-fit ml-auto">
        <input type="text" className="bg-gray-100 w-26 text-center text-xs p-1 pl-2 rounded-sm" value={displayValue} onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} onClick={e => { e.currentTarget.select() }}           onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.currentTarget.blur();
            }
          }}/>
    </div>
  </div>
  )
}

export default InputWithUnityV1
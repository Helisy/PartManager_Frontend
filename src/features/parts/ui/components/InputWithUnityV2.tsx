import { useState } from "react";

type InputWithUnityV2Props = {
  label: string;
  value: number | null;
  callBack: (value: number | null) => void;
};

function InputWithUnityV2({ label, value, callBack }: InputWithUnityV2Props) {
  const [draft, setDraft] = useState<string>("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value
      .replace(/[^0-9.,]/g, "")
      .replace(/([.,].*)[.,]/g, "$1")
      .replace(".", ","); 
    setDraft(raw);
  };

  const handleBlur = () => {
    setIsFocused(false);

    if (draft.trim() === "") {
      callBack(null); 
      return;
    }

    const numeric = Number(draft.replace(",", "."));
    if (!isNaN(numeric)) {
      callBack(numeric);
    } else {
      callBack(null);
      setDraft("");
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    setDraft(value !== null ? value.toString() : "");
  };

  const displayValue = isFocused
    ? draft
    : value !== null
    ? `${value.toString().replace(".", ",")} mm`
    : "";

  return (
    <div className="w-full">
      <h3 className="text-sm font-bold mb-2">{label}</h3>
      <div className="bg-gray-100 p-2 rounded-lg h-fit relative focus-within:outline-2 focus-within:outline-primary">
        <input
          type="text"
          placeholder="mm"
          className="focus:outline-0 w-full"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onClick={(e) => e.currentTarget.select()}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.currentTarget.blur();
            }
          }}
        />
      </div>
    </div>
  );
}

export default InputWithUnityV2;

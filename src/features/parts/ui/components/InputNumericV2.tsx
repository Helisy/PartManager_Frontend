type InputNumericV2Props = {
  label: string;
  placeholder: string;
  value: string;
  callBack: (value: string) => void;
};


function InputNumericV2({ label, placeholder, value, callBack }:InputNumericV2Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, ""); 
    callBack(raw);
  };

  return (
    <div className="w-full">
      <h3 className="text-sm font-bold mb-2">{label}</h3>
      <div className="bg-gray-100 p-2 rounded-lg h-fit relative focus-within:outline-2 focus-within:outline-primary">
        <input
          type="text"
          className="focus:outline-0 w-full"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

export default InputNumericV2;
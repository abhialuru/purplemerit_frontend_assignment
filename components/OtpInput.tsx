import { useEffect, useRef, useState } from "react";

interface OtpInputProps {
  onComplete: (otp: string) => void;
}

function OtpInput({ onComplete }: OtpInputProps) {
  const [inputArr, setInputArr] = useState(new Array(6).fill(""));

  const refArr = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    refArr.current[0]?.focus();
  }, []);

  function handleOTPeChange(value: string, index: number) {
    if (isNaN(Number(value))) return;

    const newArr = [...inputArr];
    newArr[index] = value.trim().slice(-1);

    setInputArr(newArr);

    const otp = newArr.join("");

    onComplete(otp);

    if (value) {
      refArr.current[index + 1]?.focus();
    }
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>, index: number) {
    if (!e.currentTarget.value && e.key === "Backspace") {
      refArr.current[index - 1]?.focus();
    }
  }

  return (
    <div className="w-full flex justify-center">
      <div className="w-full flex justify-between items-center">
        {inputArr.map((item, i) => (
          <input
            type="text"
            inputMode="numeric"
            key={i}
            value={item}
            onChange={(e) => handleOTPeChange(e.target.value, i)}
            ref={(input) => {
              refArr.current[i] = input;
            }}
            onKeyDown={(e) => handleKey(e, i)}
            className="border-2 border-[#E2E0E6] size-12 text-center rounded-lg outline-none focus:outline-none"
          />
        ))}
      </div>
    </div>
  );
}

export default OtpInput;

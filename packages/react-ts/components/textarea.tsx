import { useState, useEffect, useRef, type ChangeEvent } from "react";

type TextareaProps = {
  label: string;
  placeholder?: string;
  value?: string;
  onChange: (value: string) => void;
  autoresize: boolean,
  resizeable: boolean,
  minRows?: number,
  maxRows?: number,
  showCounter?: boolean,
  limitChars?: number | null,
  counterPos?: 'left' | 'right'
};

export default function Textarea({
  label,
  placeholder = "",
  value = "",
  onChange,
  resizeable = false,
  minRows = 3,
  maxRows = 10,
  showCounter = false,
  limitChars = null,
  counterPos = 'right'
}: TextareaProps) {
  const [textareaValue, setTextareaValue] = useState<string>(value);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [height, setHeight] = useState<number>(0);

  const lineHeight = 24; // Sesuaikan jika pakai Tailwind leading yang lain

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    // Hitung dan pasang batas min & max height via inline-style
    const minHeight = minRows * lineHeight;
    const maxHeight = maxRows * lineHeight;

    el.style.minHeight = `${minHeight + 16}px`;
    el.style.maxHeight = `${maxHeight}px`;
  }, [minRows, maxRows]);

  useEffect(() => {
  const el = textareaRef.current;
  if (!el) return;

  const minHeight = minRows * lineHeight;
  const maxHeight = maxRows * lineHeight;

  el.style.height = "auto"; // RESET sebelum ukur ulang
  const newHeight = el.scrollHeight;

  if (newHeight <= minHeight) {
    el.style.height = `${minHeight}px`;
  } else if (newHeight >= maxHeight) {
    el.style.height = `${maxHeight}px`;
  } else {
    el.style.height = `${newHeight}px`;
  }

  console.log(height)

  setHeight(newHeight); // (Opsional) bisa kamu pakai buat analisis
}, [textareaValue, minRows, maxRows]);


  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (limitChars !== null) {
        if (newValue.length > limitChars) return;
    }
    setTextareaValue(newValue);
    onChange(newValue);

    if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
        setHeight(textareaRef.current.scrollHeight )
    }
  };

  // Ambil ukuran pertama
  useEffect(() => {
    if (textareaRef.current) {
      setHeight(textareaRef.current.scrollHeight);
    }
  }, []);


  return (
    <div className="w-full">
        <label className="block mb-1 dark:text-white">{label}</label>
        <div className="relative">
            <textarea
                ref={textareaRef}
                placeholder={placeholder}
                value={textareaValue}
                onChange={handleChange}
                rows={minRows}
                className={`
                w-full
                px-2
                pb-2
                ${showCounter ? 'pt-8' : 'pt-2'}
                ring-1 ring-gray-700
                rounded-md
                ${resizeable ? 'resize-y': 'resize-none'}
                focus:outline-none focus:shadow-lg
                leading-6
                overflow-auto

                dark:bg-white/5 dark:text-white
                dark:focus:shadow-white/5
                `}
            />
            { showCounter && 
                <span className={`absolute top-2 text-gray-600 dark:text-white ${counterPos == "right" ? 'right-2' : 'left-2'}`}>
                    {textareaValue.length} {limitChars ? `/ ${limitChars}` : ''}
                </span>
            }
        </div>
    </div>
  );
}

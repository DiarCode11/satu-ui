import { useState } from "react";
import type { ChangeEvent, HTMLInputTypeAttribute } from "react";

type InputTypeProps = 'text' | 'number' | 'email' | 'password'| null

type InputComponentProps = {
    label: string,
    placeholder: string,
    id: string,
    type?: InputTypeProps,
    errorMsg?: string,
    defaultValue?: string,
    labelStyle?: string,
    inputStyle?: string,
    disabled?: boolean,
    limitChars?: number | null,
    prefixIcon?: React.ReactNode | null,
    suffixIcon?: React.ReactNode | null,
    onChange: (value: string) => void
}

export default function Input({label, placeholder, id, type = null, errorMsg,  defaultValue='', disabled = false, labelStyle = '', inputStyle='', limitChars = null, prefixIcon = null, suffixIcon =null,  onChange} : InputComponentProps) {
    const [value, setValue] = useState<string>(defaultValue);
    const [inputType, setInputType] = useState<InputTypeProps>(null);

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const newVal = e.target.value;
        switch(type) {
            case "email":
                setInputType("email");
                break
            case "number":
                setInputType("text");
                if (!/^\d*$/.test(newVal)) return 
                break;
            case "password":
                setInputType("password");
                break;
            default:
                setInputType("text");
                break;
        }

        
        if (limitChars && newVal.length > limitChars) return; // Check new value length instead of current value
        setValue(newVal);
        onChange(newVal);
    }

    return (
        <div className="w-full">
            <div className={`${labelStyle ? labelStyle : ''}`}>
                <label className="dark:text-white" htmlFor={id}>
                    {label}
                </label>
            </div>
            <div className="w-full relative h-9/12">
                {/* prefixIcon */}
                { prefixIcon &&
                    <span className="absolute h-full left-2 inset-y-0 flex items-center dark:text-slate-300">
                        {prefixIcon}
                    </span>
                }

                <input
                    inputMode={inputType === "number" ? "numeric" : "text"}
                    type={inputType as HTMLInputTypeAttribute}
                    id={id}
                    value={value}
                    placeholder={placeholder}
                    disabled={disabled}
                    onChange={handleChange}
                    className={`
                        w-full h-9 p-2 mt-1 text-sm rounded-md
                        bg-white text-gray-900
                        placeholder-gray-500
                        ring-1
                        focus:outline-none focus:shadow-md  focus:ring-slate-900 focus:border-slate-700

                        dark:bg-white/5 dark:text-white
                        dark:placeholder-gray-400
                        dark:ring-gray-600
                        dark:focus:shadow-md dark:focus:shadow-white/5
                        dark:focus:ring-gray-500 dark:focus:border-slate-400

                        ${suffixIcon ? 'pr-10' : ''}
                        ${prefixIcon ? 'pl-10' : ''}
                        ${disabled ? 'bg-gray-200 text-gray-500 dark:bg-neutral-700 dark:text-gray-400' : ''}
                        ${inputStyle || ''}
                    `}
                    />

                {/* suffixIcon */}
                { suffixIcon &&
                    <span className="absolute h-full right-2 inset-y-0 flex items-center dark:text-slate-300">
                        {suffixIcon}
                    </span>
                }
            </div>
            { errorMsg && (<p className="text-red-500 text-sm">{errorMsg}</p>) }
        </div>
    )
}
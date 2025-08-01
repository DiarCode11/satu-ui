"use client";
import { useState } from "react";
import type { ChangeEvent } from "react";

type RadioComponentProps = {
    name: string;
    item: string[],
    defaultItem?: string,
    cols: string,
    errorMsg?: string,

    onChange: (value: string) => void,
}

export default function Radio({name, item, defaultItem, cols, errorMsg, onChange}: RadioComponentProps) {
    const [activeItem, setActiveItem] = useState(defaultItem);

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        onChange(e.target.value);
        setActiveItem(e.target.value);
    } 



    return (
        <div className="w-full">
            <p className=" dark:text-white">{name}</p>
            <div className={`grid ${cols} grid-cols-1  pt-1 `}>
                {item.map((data, index) => (
                    <div className="flex py-1" key={index}>
                        <label htmlFor={data} className="flex items-center space-x-3 text-gray-500 cursor-pointer">
                            <div className={`h-8 w-8 rounded-full flex justify-center items-center transition-all duration-400 ${activeItem == data && 'bg-black/5 dark:bg-white/5'}`}>
                                <input 
                                    style={{
                                        appearance: 'none',
                                        WebkitAppearance: 'none',
                                        MozAppearance: 'none',
                                        width: '20px',
                                        height: '20px',
                                        borderRadius: '50%',
                                        border: '2px solid',
                                        borderColor: 'inherit',
                                        backgroundColor: 'transparent',
                                        position: 'relative',
                                        cursor: 'pointer'
                                    }}      
                                    className="text-black dark:text-white w-4 h-4 bg-black dark:bg-white checked:before:content-[''] checked:before:absolute checked:before:w-[10px] checked:before:h-[10px] checked:before:bg-black dark:checked:before:bg-white checked:before:rounded-full checked:before:top-[50%] checked:before:left-[50%] checked:before:transform checked:before:-translate-x-1/2 checked:before:-translate-y-1/2"
                                    type="radio" 
                                    name={data} 
                                    id={data} 
                                    onChange={handleChange} 
                                    value={data} 
                                    checked={activeItem == data} 
                                />
                            </div>
                            <span className="dark:text-white text-gray-950">
                                {data}
                            </span>
                        </label>
                    </div>
                ))}
            </div>
            { errorMsg && (<p className="text-red-500 text-sm">{errorMsg}</p>)}
        </div>
    )
}
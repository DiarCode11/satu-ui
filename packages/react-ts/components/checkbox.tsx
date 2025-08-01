type CheckboxProps = {
    title: string,
    data: string[],
    onChange: (value: string[]) => void
}

export default function Checkbox({ title, data, onChange } : CheckboxProps) {
    return (
        <div className="w-full">
            <div className="dark:text-white text-lg pb-2">{title}</div>
            <div className="grid grid-cols-1 gap-2">
                {data.map((item, id) => (
                    <label key={id} className="dark:text-white flex space-x-4 items-center" htmlFor={`${title}-${item}-${id}`}>
                        <input type="checkbox" className="w-5 h-5 rounded-md" id={`${title}-${item}-${id}`} />
                        <span>{item}</span>
                    </label>
                ))}
            </div>
        </div>
    )
}
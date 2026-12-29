export function TodoItem({title, completed, onToggle, onDelete}) {
    return (
        <li className="flex flex-row mt-[20px]">
            <span className="w-[300px]">{title}</span>
            <input type="checkbox" checked={completed} onChange={onToggle}/>
            <button className="ml-[20px] bg-blue-300 hover:bg-blue-600 cursor-pointer rounded" onClick={onDelete}>Delete</button>
        </li>
        
        
    )
}
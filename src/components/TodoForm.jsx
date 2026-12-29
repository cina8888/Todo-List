import { useState } from "react";

export function TodoForm({onAdd}) {
    const [title, setTitle] = useState("");

    function handleSubmit(e) {
        e.preventDefault();              // chặn trang tự động tải lại
        if (title.trim() === "") return; //rỗng thì dừng
        onAdd(title.trim());
        setTitle("");
    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <input value={title} onChange={(e) => setTitle(e.target.value)} />
                <button type="submit">Thêm</button>
            </form>        
        </>
    )
}
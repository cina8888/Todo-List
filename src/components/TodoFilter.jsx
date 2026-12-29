export function TodoFilter({onChange}) {
    return(
        <>
            <button onClick={() => onChange("All")}>Tất Cả</button>
            <button onClick={() => onChange("Pending")}>Chưa Xong</button>
            <button onClick={() => onChange("Done")}>Đã Xong</button>
        </>
    )
}
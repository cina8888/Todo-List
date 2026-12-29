export function TodoFilter({setFilter}) {
    return(
        <>
            <button onClick={() => setFilter("All")}>Tất Cả</button>
            <button onClick={() => setFilter("Pending")}>Chưa Xong</button>
            <button onClick={() => setFilter("Done")}>Đã Xong</button>
        </>
    )
}
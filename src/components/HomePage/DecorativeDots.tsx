export function DecorativeDots({ rows = 5, cols = 5 }: { rows?: number; cols?: number }) {
    return (
        <div
            className="grid gap-3 absolute top-35 right-0"
            style={{ gridTemplateColumns: `repeat(${cols}, 4px)`, gridTemplateRows: `repeat(${rows}, 4px)` }}
        >
            {Array.from({ length: rows * cols }).map((_, i) => (
                <div key={i} className="w-1 h-1 bg-secondary/40 rounded-full" />
            ))}
        </div>
    )
}

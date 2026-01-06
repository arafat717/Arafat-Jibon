import { cn } from "@/lib/utils"

interface SectionHeaderProps {
    title: string
    className?: string
    showLine?: boolean
}

export function SectionHeader({ title, className, showLine = true }: SectionHeaderProps) {
    return (
        <div className={cn("flex items-center gap-4 mb-12", className)}>
            <h2 className="text-3xl font-medium">
                <span className="text-[#C778DD]">#</span>
                {title}
            </h2>
            {showLine && <div className="h-[1px] bg-[#C778DD] flex-grow md:max-w-[512px]" />}
        </div>
    )
}

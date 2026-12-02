import { type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

interface Props {
    type: "main" | "footer" | "info"
    title?: any,
    text?: any
    Icon?: LucideIcon
    children?: ReactNode
}

export default function Card({ type, title, text, Icon, children }: Props) {
    switch (type) {
        case "main":
            return (
                <div className="relative overflow-hidden bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-green-600 via-blue-500 to-red-700" />
                    {children}
                </div>
            )
        case "info":
            return (
                <div className="bg-gray-50/80 rounded-xl p-3 border border-gray-100 flex flex-col justify-center">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-0.5">
                        {title}
                    </span>
                    <span className="text-lg font-black text-gray-700">
                        {text}
                    </span>
                </div>
            )
        case "footer":
            return (
                <div className="mt-2 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <div>
                        <span className="text-[10px] uppercase text-gray-400 block font-bold tracking-tight">{title}</span>
                        <span className="font-semibold text-gray-700 text-sm">{text}</span>
                    </div>
                    <div className="text-black group-hover:text-yellow-500 transition-colors duration-300 text-base">
                        {Icon && (
                            <Icon />
                        )}
                    </div>
                </div>
            )
        default:
            return null
    }
}
import { RotateCcw, SlidersHorizontal, type LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

interface BaseProps {
    min?: number | string;
    max?: number | string;
    Icon?: LucideIcon;
    children?: ReactNode;
}

type FilterProps =
    | ({ type: "main" | "display" | "error" } & BaseProps)
    | ({ type: "input" } & BaseProps & InputHTMLAttributes<HTMLInputElement>)
    | ({ type: "select" } & BaseProps & SelectHTMLAttributes<HTMLSelectElement>)
    | ({ type: "reset" } & BaseProps & ButtonHTMLAttributes<HTMLButtonElement>);

export default function FilterSection({ type, min, max, Icon, children, ...props }: FilterProps) {
    switch (type) {
        case "main":
            return (
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 flex flex-col lg:flex-row gap-4 items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400 self-start lg:self-center">
                        <SlidersHorizontal size={18} />
                        <span className="text-sm font-bold uppercase tracking-wider text-gray-500">Filtros</span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                        {children}
                    </div>
                </div>
            );

        case "input":
            return (
                <div className="relative flex items-center w-full sm:w-44">
                    {Icon && <Icon size={16} className="absolute left-3 text-gray-400 pointer-events-none" />}
                    <input
                        type="text"
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                        {...(props as InputHTMLAttributes<HTMLInputElement>)}
                    />
                </div>
            );

        case "select":
            return (
                <div className="relative flex items-center w-full sm:w-44">
                    {Icon && <Icon size={16} className="absolute left-3 text-gray-400 pointer-events-none" />}
                    <select
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 cursor-pointer appearance-none"
                        {...(props as SelectHTMLAttributes<HTMLSelectElement>)}
                    >
                        {children}
                    </select>
                </div>
            );

        case "reset":
            return (
                <div className="flex items-center w-full sm:w-44">
                    <button
                        type="button"
                        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
                        className="w-full flex items-center justify-start gap-2.5 pl-3 pr-4 py-2 bg-red-50 border border-transparent rounded-xl text-sm font-bold text-red-500 outline-none hover:bg-red-100/70 hover:text-red-600 transition-colors duration-200 cursor-pointer"
                    >
                        <RotateCcw size={16} className="text-red-400 shrink-0" />
                        <span>Limpar</span>
                    </button>
                </div>
            );

        case "display":
            return (
                <p className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">
                    Exibindo {min} de {max} itens
                </p>
            );

        case "error":
            return (
                <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200 text-gray-400 w-full">
                    Nenhum resultado encontrado para este filtro.
                </div>
            );

        default:
            return null;
    }
}
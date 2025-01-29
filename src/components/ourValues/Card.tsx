import { LucideIcon } from "lucide-react";

interface CardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}
export const Card = ({
    icon: Icon,
    title,
    description,
}: CardProps) => {
    return (
        <div className="flex flex-col items-center text-center group">
            <div className="mb-6 p-4 rounded-full bg-[#D8FF91]">
                <Icon className="w-6 h-6 text-gray-800" />
            </div>
            <h4 className="text-xl font-semibold mb-3">{title}</h4>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
};

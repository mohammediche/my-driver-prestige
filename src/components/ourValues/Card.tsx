import { AilesLogo } from "@/assets";
import { LucideIcon } from "lucide-react";

interface CardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    index: number;
}
export const Card = ({
    icon: Icon,
    title,
    description,
    index,
}: CardProps) => {
    return (
        <div className="relative flex flex-col items-center text-center group overflow-hidden rounded-lg">
            {/* Div pour l'image de fond */}
            {index % 2 !== 0 && (
                <div
                    className="absolute inset-0 bg-center bg-no-repeat bg-contain opacity-5 mt-6 bottom-[-30px]"
                    style={{ backgroundImage: `url(${AilesLogo})` }}
                ></div>
            )}
            <div className="mb-6 p-4 rounded-full bg-[#D8FF91]">
                <Icon className="w-6 h-6 text-gray-800" />
            </div>
            <h4 className="text-xl font-semibold mb-3">{title}</h4>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
};

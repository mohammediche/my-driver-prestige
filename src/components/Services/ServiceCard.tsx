import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
interface ServiceCardProps {
    title: string;
    image: string;
    index: number;
    lastIndex: number;
    id: string;
}
export const ServiceCard = ({
    title,
    image,
    index,
    id,
    lastIndex,
}: ServiceCardProps) => {
    const navigate = useNavigate();

    const handleRedirect = (serviceId: string) => {
        navigate(`/services/${serviceId}`);
    };
    const darkMode = index % 2 !== 0 || index === lastIndex;

    return (
        <div
            key={index}
            className={`
          rounded-2xl overflow-hidden shadow-lg
        
          ${darkMode ? 'bg-black' : 'bg-white'}
          w-full max-w-[330px]
        `}
        >
            <div className="aspect-[4/3] relative">
                <img src={image} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
                <h3
                    className={`text-lg font-medium mb-4 text-center ${darkMode ? 'text-white' : 'text-black'
                        }`}
                >
                    {title}
                </h3>
                <button
                    className={`w-full py-2 px-4 rounded-full flex items-center justify-center gap-2 text-sm border ${darkMode
                        ? 'text-white border-white hover:bg-[#D8FF91] hover:border-[#D8FF91] hover:text-black'
                        : 'text-black border-black hover:bg-[#D8FF91] hover:border-[#D8FF91] hover:text-black'
                        }`}
                    onClick={() => handleRedirect(id)}
                >
                    Découvrir
                    <ArrowUpRight size={16} />
                </button>
            </div>
        </div>
    );
};

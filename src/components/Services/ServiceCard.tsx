import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
interface ServiceCardProps {
    title: string;
    image: string;
    key: number;
    id: string;
}
export const ServiceCard = ({
    title,
    image,
    key,
    id,
}: ServiceCardProps) => {
    const navigate = useNavigate();

    const handleRedirect = (serviceId: string) => {
        navigate(`/services/${serviceId}`);
    };

    return (
        <div
            key={key}
            className={`rounded-2xl overflow-hidden bg-white shadow-lg`}
        >
            <div className="aspect-[4/3] relative">
                <img src={image} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
                <h3
                    className={`text-lg font-medium mb-4 text-black`}
                >
                    {title}
                </h3>
                <button
                    className="w-full py-2 px-4 rounded-full flex items-center justify-center gap-2 text-sm border border-black hover:bg-[#D8FF91] hover:border-[#D8FF91]"
                    onClick={() => handleRedirect(id)}
                >
                    Découvrir
                    <ArrowUpRight size={16} />
                </button>
            </div>
        </div>
    );
};

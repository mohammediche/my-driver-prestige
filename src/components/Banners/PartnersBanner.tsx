import { Partners } from "@/const/partners";
import { ShakeHands } from "../../assets/index";

interface PartnerLogoProps {
    url: string;
    alt: string;
    key: number;
}
export const PartnerLogo = ({ url, alt, key }: PartnerLogoProps) => {
    return (
        <div key={key} className="flex items-center justify-center p-4">
            <img
                src={url}
                alt={alt}
                className="h-16"
            />
        </div>
    );
};


const PartnersBanner = () => {
    return (
        <div className="relative bg-gray-900 py-16">
            <div className="absolute inset-0 overflow-hidden">
                <img
                    src={ShakeHands}
                    alt=""
                    className="w-full h-full object-cover opacity-10"
                />
            </div>
            <div className="relative max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h3 className="text-4xl font-bold text-white mb-4">
                        Nos partenaires
                    </h3>
                    <div className="h-1 w-32 bg-[#D8FF91] mx-auto"></div>
                </div>
                <div className="flex justify-center gap-8 items-center">
                    {
                        Partners.map((partner, i) => {
                            return (
                                <PartnerLogo
                                    url={partner.logo}
                                    alt={partner.alt}
                                    key={i}
                                />
                            )
                        })
                    }

                </div>
            </div>
        </div>
    )

}

export default PartnersBanner
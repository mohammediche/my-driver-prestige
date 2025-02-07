import { BgBanner } from "@/assets"
import DynamicLink from "../DynamicLink"
const DriverBanner = () => {
    return (
        <div className="relative h-[400px] overflow-hidden">
            <div className="absolute inset-0">
                <img
                    src={BgBanner}
                    alt=""
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-900/90 "></div>
            </div>
            <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center">
                <div className="max-w-2xl">
                    <h4 className="text-2xl lg:text-4xl font-bold text-white leading-tight mb-8">
                        Vous êtes chauffeur VTC et recherchez un poste stable au sein
                        d'une entreprise sérieuse et professionnelle ?
                    </h4>
                    <DynamicLink to="/chauffeur" className="bg-[#C8FF65] hover:bg-[#b8ef55] transition-colors text-black px-4 py-2 text-sm md:px-6 md:py-3 md:text-lg rounded-full font-medium"
                    >
                        Postulez dès maintenant !
                    </DynamicLink>
                </div>
            </div>
        </div>
    )
}

export default DriverBanner
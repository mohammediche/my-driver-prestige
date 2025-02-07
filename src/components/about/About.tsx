import { ArrowRight } from "lucide-react";
import AboutImg from "../../assets/images/about.png";
import DynamicLink from "../DynamicLink";
export const About = () => {
    return (
        <section className="w-full bg-black py-20">
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                <div className="w-full max-w-xs sm:max-w-md mx-auto hidden md:block">
                    <img
                        src={AboutImg}
                        alt="Mercedes luxury car in Paris"
                        className="w-full rounded-lg"
                    />
                </div>
                <div className="flex flex-col gap-6">
                    <p className="text-[#D8FF91] text-xl font-medium">Qui somme-nous</p>
                    <h2 className="text-white text-3xl md:text-4xl font-semibold">
                        L'UNIVERS DE MY DRIVER PRESTIGE
                    </h2>
                    <p className="text-gray-300 text-base md:text-lg max-w-3xl">
                        My Driver Prestige est une société de transport de personnes qui
                        allie prestations haut de gamme et solutions adaptées aux besoins du
                        quotidien. Basée à Paris, elle propose une expérience de transport
                        sur-mesure, combinant confort et modernité....
                    </p>
                    <DynamicLink to="/a-propos" className="flex items-center gap-2 text-[#D8FF91] border border-[#D8FF91] rounded-full px-8 py-3 w-fit hover:bg-[#D8FF91] hover:text-black transition-colors">
                        Nous Découvrir
                        <ArrowRight size={20} />
                    </DynamicLink>
                </div>
            </div>
        </section>
    );
};

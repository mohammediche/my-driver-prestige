import { ServicesCards } from "@/const/services-cards";
import { ServiceCard } from "./ServiceCard";
export const Services = () => {
    return (
        <div className="min-h-screen w-full bg-gray-50 py-16 px-4 md:px-12">
            <section className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h3 className="text-4xl font-bold mb-4">Nos services</h3>
                    <div className="h-1 w-32 bg-[#D8FF91] mx-auto"></div>
                    <p className="text-gray-600 mt-4">
                        MY DRIVER PRESTIGE vous propose plusieurs types de transport
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-6">
                    {ServicesCards.map((card, index) => {
                        return (
                            <ServiceCard
                                index={index}
                                lastIndex={ServicesCards.length - 1}
                                title={card.title}
                                image={card.img}
                                id={card.id}
                            />
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

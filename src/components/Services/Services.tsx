import { ServicesCards } from "@/const/services-cards";
import { ServiceCard } from "./ServiceCard";
export const Services = () => {
    return (
        <main className="min-h-screen w-full bg-gray-50 py-16 px-4 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h3 className="text-4xl font-bold mb-4">Nos services</h3>
                    <div className="h-1 w-32 bg-[#D8FF91] mx-auto"></div>
                    <p className="text-gray-600 mt-4">
                        MY DRIVER PRESTIGE vous propose plusieurs types de transport
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:grid-cols-[repeat(3,_minmax(0,_300px))] justify-center">
                    {
                        ServicesCards.map((card, index) => {
                            return (
                                <ServiceCard
                                    key={index}
                                    title={card.title}
                                    image={card.img}
                                    id={card.id}
                                />
                            )
                        })
                    }
                </div>
            </div>
        </main>
    );
}

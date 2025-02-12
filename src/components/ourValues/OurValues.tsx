import { OurValuesCards } from "@/const/ourValues-cards";
import { Card } from "./Card";
import { Bg } from "@/assets";

const OurValues = () => {
    return (
        <div className="relative py-24 px-4 overflow-hidden bg-white">
            <div className="absolute inset-0">
                <div
                    className="absolute inset-0 opacity-[0.5]"
                    style={{
                        backgroundImage: `url(${Bg})`,
                        backgroundPosition: 'center',
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat',
                    }}
                ></div>
            </div>
            <div className="relative max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h3 className="text-4xl font-bold mb-4">Nos valeurs</h3>
                    <div className="h-1 w-32 bg-[#D8FF91] mx-auto"></div>
                    <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
                        MY DRIVER PRESTIGE vous offre un service de qualité accessible et
                        éco-responsable, tout en valorisant l'élégance et le confort.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
                    {
                        OurValuesCards.map((valueCard, index) => {
                            return (
                                <Card
                                    icon={valueCard.icon}
                                    title={valueCard.title}
                                    description={valueCard.description}
                                    index={index}
                                />
                            )
                        })
                    }

                </div>
            </div>
        </div>
    )
}

export default OurValues
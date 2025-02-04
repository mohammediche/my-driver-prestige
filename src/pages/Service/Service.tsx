import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { ServicesCards } from "@/const";
import { ContactComponent } from "@/components/contact/ContactComponent";
const features = [
    "Nos chauffeurs expérimentés parlent français, anglais, espagnol et arabe",
    "Service sur mesure",
    "Véhicules haut de gamme",
    "Disponible 24/7",
]

type ServiceType = {
    icon: React.ComponentType;
    img: string;
    id: string;
    title: string;
    miniDescription: string;
    description: string;
};

export function Service() {
    const [myService, setMyService] = useState<ServiceType>();
    const { serviceId } = useParams();

    useEffect(() => {
        const serviceDetail = ServicesCards.find((service) => service.id === serviceId);
        setMyService(serviceDetail);

    }, [])

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="container mx-auto px-4 py-12">
                <Link
                    to="/"
                    className="inline-flex items-center mb-8 hover:text-gray-400"
                >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Retour
                </Link>
                <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden">
                    <div className="h-96">
                        <img
                            src={myService?.img}
                            alt={myService?.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-4 md:p-8">
                        <h1 className="text-4xl font-bold mb-6">{myService?.title}</h1>
                        <p className="text-lg mb-8 text-gray-300">{myService?.description}</p>
                        <h2 className="text-2xl font-semibold mb-4">Avantages</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-center">
                                    <span className="w-2 h-2 bg-lime-400 rounded-full mr-3"></span>
                                    <span className="text-gray-300">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <ContactComponent />
                    </div>
                </div>
            </div>
        </div>
    );
}

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { TrajetPerso } from "@/assets";
const serviceDetails = {
    title: "Trajets personnalisés",
    description:
        "Profitez d'un service de transport haut de gamme avec chauffeur privé pour tous vos déplacements. Nos véhicules luxueux et nos chauffeurs professionnels sont à votre disposition pour vous assurer un confort optimal et une expérience unique.",
    image:
        "https://mirrorful-production.s3.us-west-1.amazonaws.com/patterns/files/4742e480-5471-45ae-9d6a-cad0fbf31aab/Capture_daeIcran_2025-01-30_aI_18.40.39.png",
    features: [
        "Véhicules haut de gamme",
        "Chauffeurs expérimentés",
        "Service sur mesure",
        "Disponible 24/7",
    ],
    // Add other services details here
};
export function Service() {
    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="container mx-auto px-4 py-12">
                <Link
                    to="/"
                    className="inline-flex items-center mb-8 hover:text-gray-400"
                >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Retour
                </Link>
                <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                    <div className="h-96">
                        <img
                            src={TrajetPerso}
                            alt={serviceDetails.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-8">
                        <h1 className="text-4xl font-bold mb-6">{serviceDetails.title}</h1>
                        <p className="text-lg mb-8 text-gray-300">{serviceDetails.description}</p>
                        <h2 className="text-2xl font-semibold mb-4">Caractéristiques</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {serviceDetails.features.map((feature, index) => (
                                <li key={index} className="flex items-center">
                                    <span className="w-2 h-2 bg-lime-400 rounded-full mr-3"></span>
                                    <span className="text-gray-300">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

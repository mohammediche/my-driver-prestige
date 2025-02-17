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
                <div className="rounded-lg shadow-lg overflow-hidden">
                    <div className="h-96">
                        <img
                            src={myService?.img}
                            alt={myService?.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-4 md:p-8">
                        <h1 className="text-4xl font-bold mb-6">{myService?.title}</h1>
                        <p className="text-lg mb-8 text-gray-300 text-justify">{myService?.description}</p>
                        <h2 className="text-2xl font-semibold mb-4">Avantages</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-center">
                                    <span className="w-2 h-2 bg-lime-400 rounded-full mr-3"></span>
                                    <span className="text-gray-300">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="py-4 md:py-8">
                            <h2 className="text-lg italic font-semibold mb-4">Service complémentaire</h2>
                            <p className="text-base font-['Abhaya_Libre'] italic mb-8 text-gray-300 text-justify">
                                Nous avons à cœur de collaborer avec des experts reconnus dans leur domaine afin de garantir
                                un service d’exception à nos clients. C’est pourquoi nous sommes fiers de compter parmi nos
                                partenaires <strong>Serenity Guard</strong>, une société spécialisée en protection rapprochée. Avec 25 ans
                                d’expérience dans la sécurité Publique et des missions réalisées dans des environnements
                                sensibles, <strong>Serenity Guard</strong> incarne le professionnalisme et la rigueur indispensables
                                à ce type de prestations. Grâce à ce partenariat, nous proposons à nos clients, sur demande
                                et après étude personnalisée, des services de protection rapprochée adaptés à leurs besoins
                                spécifiques. Pour toute demande de devis, n’hésitez pas à nous contacter.
                            </p>
                        </div>
                        <ContactComponent />
                    </div>
                </div>
            </div>
        </div>
    );
}

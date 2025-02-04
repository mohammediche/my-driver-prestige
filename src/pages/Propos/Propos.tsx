import { APropos } from "@/assets";
import { Services } from "@/components/Services/Services";
import { ContactComponent } from "@/components/contact/ContactComponent";
import OurValues from "@/components/ourValues/OurValues";
import { Car, ShieldCheck, User, Phone } from "lucide-react";
export function Propos() {
    return (
        <div className="min-h-screen w-full bg-gray-900">
            <div className="relative h-[60vh] w-full">
                <div className="absolute inset-0">
                    <img
                        src={APropos}
                        alt="Luxury car interior"
                        className="w-full h-full object-cover brightness-50"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        L'UNIVERS DE MY DRIVER PRESTIGE
                    </h1>
                </div>
            </div>
            <div className="mx-auto py-16">
                <section className="grid md:grid-cols-2 gap-12 items-center mx-4 md:mx-16 pb-16">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-[#d8ff91]">Qui somme-nous</h2>
                        <p className="text-gray-300 leading-relaxed">
                            My Driver Prestige est une société de VTC (voiture de tourisme avec chauffeur) qui allie
                            prestations haut de gamme et solutions adaptées aux besoins du quotidien. Basée à Paris,
                            elle propose une expérience de transport sur-mesure, combinant confort et modernité.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            Sa flotte diversifiée est dimensionnée pour répondre à toutes les attentes : des véhicules
                            hybrides pour des déplacements quotidiens, associant praticité et respect de
                            l’environnement, mais aussi des véhicules premium pour des occasions spéciales où le luxe
                            est essentiel. Cette combinaison permet de s’adapter à une clientèle variée et soucieuse de
                            la qualité du service proposé.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            Créée en 2024, l’entreprise s’appuie sur une longue expérience de sa fondatrice dans le
                            secteur des VTC. Aussi, My Driver Prestige est déjà devenue une référence dans son
                            domaine, offrant plus qu’un simple déplacement : une expérience unique, où la qualité de
                            service garantit des prestations irréprochables et adaptées aux attentes les plus exigeantes.
                            Mieux qu’un métier, le transport n’est-il pas un art de servir et d’anticiper les besoins de ses
                            clients et voyageurs, tout en valorisant ses acteurs, les chauffeurs qui partagent cette même
                            vision et cette même ambition ?
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            {
                                icon: User,
                                title: "Chauffeurs Polyglottes",
                                text: "Nos chauffeurs expérimentés parlent français, anglais, espagnol et arabe",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Service sur mesure",
                                text: "Profitez d'un service personnalisé, adapté à vos besoins, pour des trajets sur mesure.",
                            },
                            {
                                icon: Car,
                                title: "Véhicules haut de gamme",
                                text: "Voyagez avec élégance et sécurité grâce à nos véhicules premium.",
                            },
                            {
                                icon: Phone,
                                title: "Disponible 24/7",
                                text: "Un service fiable et réactif, accessible jour et nuit.",
                            },
                        ].map((item, index) => (
                            <div key={index} className="p-6 bg-gray-800 rounded-lg">
                                <item.icon className="w-8 h-8 mb-3 text-gray-300" />
                                <h3 className="font-semibold mb-2 text-white">{item.title}</h3>
                                <p className="text-sm text-gray-400">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </section>
                <OurValues />
                <Services />
                <ContactComponent />
            </div>
        </div>
    );
}

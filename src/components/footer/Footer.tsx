import { Visa, Mastercard, AmericanExpress, Cb, Facebook, Insta, Snapchat, Tiktok, Logo } from "@/assets";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ServicesCards } from "@/const";

export const Footer = () => {
    const today = new Date();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <footer className="bg-black text-white py-10 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
                    {/* Vehicles Column */}
                    <div>
                        <h3 className="text-[#D8FF91] text-xl font-semibold mb-4">Nos véhicules</h3>
                        <ul className="space-y-2">
                            {["Hybride", "Berline", "SUV", "Van", "Électrique"].map(
                                (item) => (
                                    <li key={item}>
                                        <p
                                            className="hover:text-[#D8FF91] transition-colors"
                                        >
                                            {item}
                                        </p>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>
                    {/* Services Column */}
                    <div>
                        <h3 className="text-[#D8FF91] text-xl font-semibold mb-4">Nos Services</h3>
                        <ul className="space-y-2">
                            {[
                                "Trajets personnalisés",
                                "Aéroports et gares",
                                "Les parcs d'attractions",
                                "Transports scolaires",
                                "Excursions touristique",
                                "Événements",
                                "Partenariat entreprises",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="hover:text-[#D8FF91] transition-colors"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Pages Column */}
                    <div>
                        <h3 className="text-[#D8FF91] text-xl font-semibold mb-4">Nos pages</h3>
                        <ul className="space-y-2">
                            {["Accueil", "Services", "Postuler", "À propos", "Contact"].map(
                                (item) => (
                                    item === "Services" ?
                                        <div className="relative">
                                            <button
                                                className="flex items-center text-white hover:text-[#D8FF91]"
                                                onClick={() => setIsOpen(!isOpen)}
                                                onMouseEnter={() => setIsOpen(true)}
                                            >
                                                Services
                                                <ChevronDown
                                                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                                                />
                                            </button>
                                            {isOpen && (
                                                <div className="pl-4">
                                                    {ServicesCards.map((item, index) => (
                                                        <a href={`/services/${item.id}`}
                                                            key={index}
                                                            className="flex items-center space-x-2 px-3 py-2 text-white hover:text-[#D8FF91] rounded-md"
                                                        >
                                                            <item.icon className="h-5 w-5" />
                                                            <span>{item?.title}</span>
                                                        </a>
                                                    ))}
                                                </div>
                                            )}
                                        </div> :
                                        <li key={item}>
                                            <a
                                                href="#"
                                                className="hover:text-[#D8FF91] transition-colors"
                                            >
                                                {item}
                                            </a>
                                        </li>
                                ),
                            )}
                        </ul>
                    </div>
                    {/* Logo and Social Media */}
                    <div className="md:col-span-3 lg:col-span-1">
                        <div className="flex items-center mb-8">
                            <img
                                src={Logo}
                                alt="MY DRIVER PRESTIGE logo"
                                className="h-12"
                            />
                        </div>
                        <div className="flex gap-8 mb-6">
                            <a href="#" className="hover:text-[#D8FF91] transition-colors">
                                <img
                                    src={Facebook}
                                    alt="Visiter notre page Facebook"
                                    className="h-6"
                                />
                            </a>
                            <a href="#" className="hover:text-[#D8FF91] transition-colors">
                                <img
                                    src={Insta}
                                    alt="Visiter notre page Instagram"
                                    className="h-6"
                                />
                            </a>
                            <a href="#" className="hover:text-[#D8FF91] transition-colors">
                                <img
                                    src={Tiktok}
                                    alt="Visiter notre page Tiktok"
                                    className="h-6"
                                />
                            </a>
                            <a href="#" className="hover:text-[#D8FF91] transition-colors">
                                <img
                                    src={Snapchat}
                                    alt="Visiter notre page Snapchat"
                                    className="h-6"
                                />
                            </a>
                        </div>
                    </div>
                </div>
                {/* Copyright and Payment Methods */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400">
                        Copyright © {today.getFullYear()} MY DRIVER PRESTIGE. Tous droits réservés.
                    </p>
                    <div className="flex gap-4">
                        <img
                            src={Visa}
                            alt="icon Visa"
                            className="h-12"
                        />
                        <img
                            src={Mastercard}
                            alt="icon Mastercard"
                            className="h-12"
                        />
                        <img
                            src={AmericanExpress}
                            alt="icon American Express"
                            className="h-12"
                        />
                        <img
                            src={Cb}
                            alt="icon carte bancaire"
                            className="h-12"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};

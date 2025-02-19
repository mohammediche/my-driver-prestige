import { useState } from "react";
import {
  ChevronDown,
  X,
} from "lucide-react";
import { ServicesMenu } from "./ServicesMenu";
import { ServicesCards } from "@/const";
import Logo from "../../assets/images/logo-my-driver-prestige.svg";
import DynamicLink from "../DynamicLink";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-black shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <DynamicLink to="/">
              <img
                src={Logo}
                alt="MY DRIVER PRESTIGE logo"
                className="h-12"
              />
            </DynamicLink>
          </div>
          <nav className="hidden md:flex space-x-8">
            <DynamicLink to="/" className="text-white hover:text-[#D8FF91]">
              Accueil
            </DynamicLink>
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
                <div
                  className="absolute top-full -translate-x-1/3 z-10"
                  style={{ left: '-130px' }}
                  onMouseLeave={() => setIsOpen(false)}
                >
                  <ServicesMenu />
                </div>
              )}
            </div>
            <DynamicLink to="/chauffeur" className="text-white hover:text-[#D8FF91]">
              Chauffeurs
            </DynamicLink>
            <DynamicLink to="a-propos" className="text-white hover:text-[#D8FF91]">
              À propos
            </DynamicLink>
            <DynamicLink to="/contact" className="text-white hover:text-[#D8FF91]">
              Contact
            </DynamicLink>
          </nav>
          <button
            className="md:hidden text-white hover:text-[#D8FF91]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="/"
                className="block px-3 py-2 text-white hover:text-[#D8FF91] rounded-md"
              >
                Accueil
              </a>
              <button
                className="w-full text-left px-3 py-2 text-white hover:text-[#D8FF91] rounded-md"
                onClick={() => setIsOpen(!isOpen)}
              >
                Services
                <ChevronDown
                  className={`ml-1 h-4 w-4 inline transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <div className="pl-4">
                  {ServicesCards.map((item, index) => (
                    <a
                      href={`/services/${item.id}`}
                      key={index}
                      className="flex items-center space-x-2 px-3 py-2 text-white hover:text-[#D8FF91] rounded-md"
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item?.title}</span>
                    </a>
                  ))}
                </div>
              )}
              <DynamicLink
                to="/chauffeur"
                className="block px-3 py-2 text-white hover:text-[#D8FF91] rounded-md"
              >
                Chauffeurs
              </DynamicLink>
              <DynamicLink
                to="a-propos"
                className="block px-3 py-2 text-white hover:text-[#D8FF91] rounded-md"
              >
                À propos
              </DynamicLink>
              <DynamicLink
                to="/contact"
                className="block px-3 py-2 text-white hover:text-[#D8FF91] rounded-md"
              >
                Contact
              </DynamicLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

import React from "react";
import { useForm } from "react-hook-form";
import { ChevronDown } from "lucide-react";

interface FormData {
    service: string;
    numberOfPeople: number;
    departureDate: string;
    returnDate: string;
    additionalInfo: string;
}
const CustomServiceForm = () => {
    const { register, handleSubmit } = useForm<FormData>();
    const onSubmit = (data: FormData) => {
        console.log(data);
    };

    return (
        <div className="w-full max-w-lg mx-auto bg-[#0d0d0d] rounded-xl p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
                <div className="relative">
                    <select
                        {...register("service")}
                        className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg appearance-none border border-gray-700 focus:outline-none focus:border-gray-500"
                    >
                        <option value="">Sélectionner le service souhaité</option>
                        <option value="service1">Service 1</option>
                        <option value="service2">Service 2</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                <input
                    type="number"
                    placeholder="Nombre de personnes"
                    {...register("numberOfPeople")}
                    className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg border border-gray-700 focus:outline-none focus:border-gray-500"
                />
                <div className="relative">
                    <input
                        type="date"
                        placeholder="Date de départ"
                        {...register("departureDate")}
                        className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg appearance-none border border-gray-700 focus:outline-none focus:border-gray-500"
                    />
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                <div className="relative">
                    <input
                        type="date"
                        placeholder="Date du retour"
                        {...register("returnDate")}
                        className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg appearance-none border border-gray-700 focus:outline-none focus:border-gray-500"
                    />
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                <textarea
                    placeholder="Dites-nous en plus..."
                    {...register("additionalInfo")}
                    className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg border border-gray-700 focus:outline-none focus:border-gray-500 min-h-[150px] resize-none"
                />
                <button
                    type="submit"
                    className="w-full bg-[#d1ff1a] text-black font-medium py-4 px-6 rounded-lg hover:bg-[#b8e617] transition-colors duration-200"
                >
                    Demander un devis gratuitement
                </button>
            </form>
        </div>
    );
}

export default CustomServiceForm

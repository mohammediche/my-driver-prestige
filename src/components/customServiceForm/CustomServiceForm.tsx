import React, {useState} from "react";
import { useForm } from "react-hook-form";
import { ChevronDown } from "lucide-react";
import FormModel from "@/components/formModel/FormModel";
import {serviceFormSchema, type ServiceFormData, PopupFormData} from "@/lib/schema"
import {zodResolver} from "@hookform/resolvers/zod";
import axios from "axios";


const CustomServiceForm = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [customServiceData, setCustomServiceData] = useState<ServiceFormData | null>(null);

    const { register, handleSubmit, reset,formState: {errors} } = useForm<ServiceFormData>({
        resolver: zodResolver( serviceFormSchema),
    });

    const onSubmit = async (data: ServiceFormData) => {
        console.log('first',data)
        setCustomServiceData(data)
        setIsModalOpen(true)
    };

    const handleCustomServiceSubmit = async (clientData: PopupFormData) => {
        console.log('secend',clientData)
        const customServiceFormatedData = {
            destinationDetails: customServiceData,
            clientDetails: clientData
        }
        console.log('customServiceFormatedData',customServiceFormatedData)
        try {
            const customServiceInfo = await axios.post("http://localhost:5000/custom-rides/create",
                customServiceFormatedData,
                { headers: {
                    "Content-Type": "application/json",
                }})
            reset()
            setIsModalOpen(false)


        } catch (error) {
            console.error("Error submitting quote:", error);
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto rounded-xl">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
                <div className="relative">
                    <select
                        {...register("service")}
                        className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg appearance-none border border-gray-700 focus:outline-none focus:border-gray-500"
                    >
                        <option value="">Sélectionner le service souhaité</option>
                        <option value="Trajets personnalisés">Trajets personnalisés</option>
                        <option value="Aéroports et gares">Aéroports et gares</option>
                        <option value="Les parcs d’attractions">Les parcs d’attractions</option>
                        <option value="Transports scolaires">Transports scolaires</option>
                        <option value="Excursions touristique">Excursions touristique</option>
                        <option value="Évenements">Évenements</option>
                        <option value="Partenariat entreprises">Partenariat entreprises</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    {errors.service && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.service.message}
                        </p>
                    )}
                </div>

                <div className="relative">
                <input
                    type="number"
                    placeholder="Nombre de personnes"
                    {...register("numberOfPeople")}
                    className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg border border-gray-700 focus:outline-none focus:border-gray-500"
                />
                {errors.numberOfPeople && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.numberOfPeople.message}
                    </p>
                )}
                </div>

                <div className="relative">
                    <input
                        type="date"
                        placeholder="Date de départ"
                        {...register("departureDate")}
                        className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg appearance-none border border-gray-700 focus:outline-none focus:border-gray-500 "
                    />
                    {errors.departureDate && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.departureDate.message}
                        </p>
                    )}
                </div>
                <div className="relative">
                    <input
                        type="date"
                        placeholder="Date du retour"
                        {...register("returnDate")}
                        className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg appearance-none border border-gray-700 focus:outline-none focus:border-gray-500"
                    />
                    {errors.returnDate && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.returnDate.message}
                        </p>
                    )}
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

            <FormModel
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCustomServiceSubmit}
                isServiceForm={true}
            />
        </div>
    );
}

export default CustomServiceForm

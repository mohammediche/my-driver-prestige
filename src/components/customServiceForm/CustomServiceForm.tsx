import { useState } from "react";
import { useForm } from "react-hook-form";
import {ArrowRight, ChevronDown, Loader2} from "lucide-react";
import FormModel from "@/components/formModel/FormModel";
import { serviceFormSchema, type ServiceFormData, PopupFormData } from "@/lib/schema"
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { usePopup } from "@/components/context/PopupContext";
import { ServicesCards } from "@/const";
import API from "@/API";


const CustomServiceForm = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [customServiceData, setCustomServiceData] = useState<ServiceFormData | null>(null);
    const { showPopup } = usePopup();


    const { register, handleSubmit, reset, formState: { errors } } = useForm<ServiceFormData>({
        resolver: zodResolver(serviceFormSchema),
    });

    const onSubmit = async (data: ServiceFormData) => {
        setCustomServiceData(data)
        setIsModalOpen(true)
    };

    const handleCustomServiceSubmit = async (clientData: PopupFormData) => {
        setIsSubmitting(true)
        const customServiceFormatedData = {
            destinationDetails: customServiceData,
            clientDetails: clientData
        }
        try {
            await axios.post(`${API.getBaseURL()}/custom-rides/create`,
                customServiceFormatedData,
                {
                    headers: {
                        "Content-Type": "application/json",
                    }
                })
            setIsSubmitting(false)
            reset()
            setIsModalOpen(false)
            showPopup("success", "Votre demande a été envoyée avec succès!");

        } catch (error) {
            console.error("Error submitting quote:", error);
            showPopup(
                "error",
                error instanceof Error ? error.message : "Une erreur est survenue",
            );
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto rounded-xl">
            <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
                <div className="relative">
                    <select
                        {...register("service")}
                        className="w-full bg-[#1a1a1a] text-gray-300 p-4 rounded-lg appearance-none border border-gray-700 focus:outline-none focus:border-gray-500"
                    >
                        <option value="">Sélectionner le service souhaité</option>
                        {
                            ServicesCards.map((service) => {
                                return (
                                    <option value={service.title}>{service.title}</option>
                                )
                            })
                        }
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
                    <label htmlFor="departureDate" className="block text-sm text-gray-500 mb-2">
                        Date de départ
                    </label>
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
                    <label htmlFor="returnDate" className="block text-sm text-gray-500 mb-2">
                        Date du retour
                    </label>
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
                isSubmitting={isSubmitting}
            />
        </div>
    );
}

export default CustomServiceForm

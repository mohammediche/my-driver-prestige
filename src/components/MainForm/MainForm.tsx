import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { simpleJourneySchema, returnJourneySchema, type FormData, type PopupFormData } from '@/lib/schema'
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import FormModel from "@/components/formModel/FormModel";
import {usePopup} from "@/components/context/PopupContext";
import API from "@/API"




const MainForm = () => {
    const [isReturnJourney, setIsReturnJourney] = useState(false);
    const [rideType, setRideType] = useState("oneway");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rideData, setRideData] = useState<FormData | null>(null);
    const { showPopup } = usePopup();


    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(isReturnJourney ? returnJourneySchema : simpleJourneySchema),
    });


    const onSubmit = async (data: FormData) => {
        setRideData(data);
        setIsModalOpen(true);
    };

    const handleFormSubmit = async (clientData: PopupFormData) => {
        const rideFormatedData = {
            type: rideType,
            pickupLocation: rideData?.pickupLocation,
            pickupTime: `${rideData?.pickupTime}:00`,
            pickupDate: rideData?.pickupDate,
            arrivalLocation: rideData?.arrivalLocation,
            returnDate: rideData?.returnDate,
            clientDetails: clientData
        }
        try {
            const rideInfo = await axios.post( `${API.getBaseURL()}/rides/create`, rideFormatedData, {
                headers: {
                    "Content-Type": "application/json",
                }
            })
            setIsModalOpen(false)
            reset()
            showPopup("success", "Votre demande a été envoyée avec succès!");

        } catch (error) {
            showPopup(
                "error",
                error instanceof Error ? error.message : "Une erreur est survenue",
            );
            console.error("Error submitting quote:", error);
        }
    };


    return (
        <div className="relative w-full p-4">
            <div className="max-w-6xl mx-auto">
                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => {
                            setIsReturnJourney(false);
                            setRideType("oneway");
                            reset();
                        }}
                        className={`px-6 py-3 rounded-lg ${!isReturnJourney ? "bg-white text-black" : "bg-gray-700 text-white"}`}
                    >
                        Trajet aller simple
                    </button>
                    <button
                        onClick={() => {
                            setIsReturnJourney(true);
                            setRideType("roundway")
                            reset();
                        }}
                        className={`px-6 py-3 rounded-lg ${isReturnJourney ? "bg-white text-black" : "bg-gray-700 text-white"}`}
                    >
                        Trajet aller retour
                    </button>
                </div>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-gray-800 rounded-2xl p-6"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
                        <div className="relative">
                            <label className="text-white mb-2 block">Adresse de départ</label>
                            <div className="relative">
                                <MapPin
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    {...register("pickupLocation")}
                                    type="text"
                                    placeholder="Rechercher"
                                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white ${errors.pickupLocation ? "border-2 border-red-500" : ""}`}
                                />
                            </div>
                            {errors.pickupLocation && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.pickupLocation.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="text-white mb-2 block">Adresse d'arrivée</label>
                            <div className="relative">
                                <MapPin
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    {...register("arrivalLocation")}
                                    type="text"
                                    placeholder="Rechercher"
                                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white ${errors.arrivalLocation ? "border-2 border-red-500" : ""}`}
                                />
                            </div>
                            {errors.arrivalLocation && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.arrivalLocation.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="text-white mb-2 block">Date du départ</label>
                            <div className="relative">
                                <Calendar
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    {...register("pickupDate")}
                                    type="date"
                                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white ${errors.pickupDate ? "border-2 border-red-500" : ""}`}
                                />
                            </div>
                            {errors.pickupDate && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.pickupDate.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="text-white mb-2 block">Heure du départ</label>
                            <div className="relative">
                                <Calendar
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    {...register("pickupTime")}
                                    type="time"
                                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white ${errors.pickupTime ? "border-2 border-red-500" : ""}`}
                                />
                            </div>
                            {errors.pickupTime && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.pickupTime.message}
                                </p>
                            )}
                        </div>
                        {isReturnJourney && (
                            <div>
                                <label className="text-white mb-2 block">Date de retour </label>
                                <div className="relative">
                                    <Calendar
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                        size={20}
                                    />
                                    <input
                                        {...register("returnDate")}
                                        type="date"
                                        className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white ${errors.returnDate ? "border-2 border-red-500" : ""}`}
                                    />
                                </div>
                                {errors.returnDate && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.returnDate.message}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button
                            type="submit"
                            className="bg-lime-400 text-black px-6 py-3 rounded-lg font-medium flex items-center gap-2"
                        >
                            Demander un devis gratuitement
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </form>
            </div>
            <FormModel
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleFormSubmit}
            />
        </div>
    );
}

export default MainForm

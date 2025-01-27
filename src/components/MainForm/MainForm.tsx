import React from "react";
import { useForm } from "react-hook-form";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { mainFormSchema, type mainFormSchemaData} from '@/lib/schema'
import {zodResolver} from "@hookform/resolvers/zod";




const MainForm = () => {
    const { register, handleSubmit, formState: {errors} } = useForm<mainFormSchemaData>({
        resolver: zodResolver(mainFormSchema),
    });


    const onSubmit = (data: mainFormSchemaData) => {
        console.log(data);
    };


    return (
        <main className="w-full min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-7xl bg-white rounded-3xl p-8 shadow-sm"
            >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div className="space-y-2">
                        <label className="block text-gray-700 text-sm font-medium">
                            Adresse de départ
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                {...register("departureAddress")}
                                type="text"
                                placeholder="Rechercher"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200"
                            />
                        </div>
                        {errors.departureAddress && (
                            <span className="text-red-500 text-sm">
                            {errors.departureAddress.message}
                          </span>
                        )}
                    </div>
                    <div className="space-y-2">
                        <label className="block text-gray-700 text-sm font-medium">
                            Date du départ
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                {...register("departureDate")}
                                type="date"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200"
                            />
                        </div>
                        {errors.departureDate && (
                            <span className="text-red-500 text-sm">
                            {errors.departureDate.message}
                          </span>
                        )}
                    </div>
                    <div className="space-y-2">
                        <label className="block text-gray-700 text-sm font-medium">
                            Adresse d'arrivée
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                {...register("arrivalAddress")}
                                type="text"
                                placeholder="Rechercher"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200"
                            />
                        </div>
                        {errors.arrivalAddress && (
                            <span className="text-red-500 text-sm">
                            {errors.arrivalAddress.message}
                          </span>
                        )}
                    </div>
                    <div className="space-y-2">
                        <label className="block text-gray-700 text-sm font-medium">
                            Date d'arrivée
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                {...register("arrivalDate")}
                                type="date"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200"
                            />
                        </div>
                        {errors.arrivalDate && (
                            <span className="text-red-500 text-sm">
                            {errors.arrivalDate.message}
                          </span>
                        )}
                    </div>
                    <div className="mt-6 flex justify-center">
                        <button
                            type="submit"
                            className="bg-[#E5FFA1] text-black px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-[#d9ff7a] transition-colors"
                        >
                            Demander un devis
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

            </form>
        </main>
    );
}

export default MainForm

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { driverFormSchema, type driverFormSchemaData } from "@/lib/schema";
import axios from "axios";
import { usePopup } from "@/components/context/PopupContext";
import API from "@/API";
import { Loader2 } from "lucide-react";

const DriverForm = () => {

    const { showPopup } = usePopup();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        watch,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<driverFormSchemaData>({
        resolver: zodResolver(driverFormSchema),
    });

    const cvFile = watch("cvFile");

    const onSubmit = async (data: driverFormSchemaData) => {
        setIsSubmitting(true)
        const driverFormatedData = new FormData();
        driverFormatedData.append('fullName', data.fullName);
        driverFormatedData.append('email', data.email);
        driverFormatedData.append('phoneNumber', data.phone);
        driverFormatedData.append('about', data.about);
        driverFormatedData.append('cvFile', data?.cvFile[0]);

        try {
            await axios.post(`${API.getBaseURL()}/driver/create`, driverFormatedData)
            reset()
            setIsSubmitting(false)
            showPopup("success", "Votre demande a été envoyée avec succès!");


        } catch (error) {
            showPopup(
                "error",
                error instanceof Error ? error.message : "Une erreur est survenue",
            );
            setIsSubmitting(false)
            console.error("Error submitting form:", error);
        }
    };

    return (
        <main className="min-h-screen w-full bg-white p-4 md:p-8">
            <div className="max-w-3xl mx-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <input
                            type="text"
                            placeholder="Nom complet*"
                            {...register("fullName")}
                            className="w-full p-3 border rounded-md"
                        />
                        {errors.fullName && (
                            <span className="text-red-500 text-sm">
                                {errors.fullName.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <input
                            type="email"
                            placeholder="Adresse Email*"
                            {...register("email")}
                            className="w-full p-3 border rounded-md"
                        />
                        {errors.email && (
                            <span className="text-red-500 text-sm">
                                {errors.email.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <input
                            type="tel"
                            placeholder="Numéro de téléphone*"
                            {...register("phone")}
                            className="w-full p-3 border rounded-md"
                        />
                        {errors.phone && (
                            <span className="text-red-500 text-sm">
                                {errors.phone.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <textarea
                            placeholder="Parlez-nous de vous.."
                            {...register("about")}
                            className="w-full p-3 border rounded-md h-32"
                        />
                    </div>
                    <div>
                        <label className="inline-block px-4 py-2 border rounded-md cursor-pointer bg-white">
                            Importer votre CV
                            <input type="file" {...register("cvFile")} className="hidden" accept=".pdf,.doc,.docx" />
                        </label>
                        {cvFile && cvFile[0] && (
                            <div className="mt-2 text-sm text-gray-600">
                                Fichier sélectionné : {cvFile[0].name}
                            </div>
                        )}
                    </div>
                    {errors.cvFile && (
                        <span className="text-red-500 text-sm">
                            {typeof errors.cvFile?.message === 'string' && errors.cvFile.message}
                        </span>
                    )}
                    <div className="flex items-start gap-2">
                        <input type="checkbox" {...register("consent")} className="mt-1" />
                        <label className="text-sm text-gray-600">
                            J'accepte que mes données soient traitées par MY DRIVER PRESTIGE
                            dans le cadre de ma candidature *
                        </label>
                    </div>
                    {errors.consent && (
                        <span className="text-red-500 text-sm block">
                            {errors.consent.message}
                        </span>
                    )}

                    <button
                        type="submit"
                        className={`w-full font-medium py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center
                         ${isSubmitting ? "bg-gray-600 text-gray-300 cursor-not-allowed" : "bg-[#d1ff1a] text-black hover:bg-[#b8e617]"}`}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="animate-spin mr-2" size={20} />
                                En cours...
                            </>
                        ) : (
                            " Envoyer ma candidature"
                        )}

                    </button>
                </form>
            </div>
        </main>
    );
}

export default DriverForm

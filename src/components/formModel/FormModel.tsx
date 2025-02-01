import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { popupFormSchema, type PopupFormData } from "@/lib/schema";

interface QuoteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: PopupFormData) => Promise<void>;
    title?: string;
    submitButtonText?: string;
    isServiceForm?: boolean;
}
const FormModel = ({ isOpen,onClose,onSubmit,isServiceForm}: QuoteModalProps) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<PopupFormData>({
        resolver: zodResolver(popupFormSchema),
    });
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className=" rounded-2xl p-6 w-full max-w-lg mx-4 relative">
                <button
                    onClick={onClose}
                    className="absolute right-8 top-8 text-gray-400 hover:text-gray-800"
                >
                    <X size={24} />
                </button>

                <div className=" w-full bg-white p-4 md:p-8">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="max-w-2xl mx-auto space-y-6"
                    >
                        <h1 className="text-2xl font-bold mb-8">
                            Finaliser votre demande de devis :
                        </h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {!isServiceForm &&
                                <>
                                    <div>
                                        <input
                                            {...register("siegeBebe")}
                                            placeholder="Siège bébé"
                                            className="w-full p-3 border rounded-md"
                                        />
                                        {errors.siegeBebe && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.siegeBebe.message}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <input
                                            {...register("pancartePersonnalisee")}
                                            placeholder="Pancarte personnalisée"
                                            className="w-full p-3 border rounded-md"
                                        />
                                        {errors.pancartePersonnalisee && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.pancartePersonnalisee.message}
                                            </p>
                                        )}
                                    </div>
                                </>

                            }


                            <div>
                                <input
                                    {...register("serviceSecurite")}
                                    placeholder="Service de sécurité rapprochée"
                                    className="w-full p-3 border rounded-md"
                                />
                                {errors.serviceSecurite && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.serviceSecurite.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <input
                                    {...register("nomComplet")}
                                    placeholder="Nom complet"
                                    className="w-full p-3 border rounded-md"
                                />
                                {errors.nomComplet && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.nomComplet.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <input
                                    {...register("telephone")}
                                    placeholder="Numéro de téléphone"
                                    className="w-full p-3 border rounded-md"
                                />
                                {errors.telephone && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.telephone.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <input
                                    {...register("email")}
                                    placeholder="Adresse e-mail"
                                    type="email"
                                    className="w-full p-3 border rounded-md"
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>
                        </div>
                        {!isServiceForm &&
                            <>
                                <div>
                              <textarea
                                  {...register("details")}
                                  placeholder="Dites-nous en plus..."
                                  className="w-full p-3 border rounded-md h-32"
                              />
                                    {errors.details && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.details.message}
                                        </p>
                                    )}
                                </div>
                            </>
                        }


                        <button
                            type="submit"
                            className="w-full bg-[#d6ff99] text-black py-4 rounded-md hover:bg-[#c8f589] transition-colors"
                        >
                            Demander un devis gratuitement
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default FormModel
